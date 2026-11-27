# Servidor LOCAL de pruebas (producción usa api/create-payment-intent.js en Vercel).
# El precio se calcula aquí con la tabla oficial; el navegador solo envía la configuración.
require 'webrick'
require 'net/http'
require 'uri'
require 'json'

PORT = 8085
STRIPE_SECRET_KEY = ENV['STRIPE_SECRET_KEY']

# Debe coincidir con PRICING_MATRIX de app.js y de api/create-payment-intent.js
PRICING_MATRIX = {
  4 => { base: 16750, dim: '130 x 90 cm',
         cubiertas: { 'MEL BLANCA' => 0, 'MEL NEGRA' => 0, 'DALLAS' => 3000, 'DIAMOND' => 3550, 'SGABRIEL' => 3550, 'CTT LIGHT' => 4550 },
         bases: { 'POLAR' => 0, 'ROSA' => 0, 'MOCZAN' => 0, 'PAROTA' => 3900 },
         diseno: { 'LISO' => 0, 'LAMBRIN' => 2750 } },
  6 => { base: 20800, dim: '160 x 100 cm',
         cubiertas: { 'MEL BLANCA' => 0, 'MEL NEGRA' => 0, 'DALLAS' => 4300, 'DIAMOND' => 5250, 'SGABRIEL' => 5250, 'CTT LIGHT' => 7250 },
         bases: { 'POLAR' => 0, 'ROSA' => 0, 'MOCZAN' => 0, 'PAROTA' => 3150 },
         diseno: { 'LISO' => 0, 'LAMBRIN' => 4000 } },
  8 => { base: 25300, dim: '230 x 125 cm',
         cubiertas: { 'MEL BLANCA' => 0, 'MEL NEGRA' => 0, 'DALLAS' => 9250, 'DIAMOND' => 11150, 'SGABRIEL' => 11150, 'CTT LIGHT' => 15100 },
         bases: { 'POLAR' => 0, 'ROSA' => 0, 'MOCZAN' => 0, 'PAROTA' => 4850 },
         diseno: { 'LISO' => 0, 'LAMBRIN' => 4850 } }
}.freeze

# Mismos códigos que api/create-payment-intent.js (solo aplican pagando el total de contado)
PROMO_CODES = { 'CONTADO5' => 5 }.freeze

class PaymentIntentServlet < WEBrick::HTTPServlet::AbstractServlet
  def json(response, status, obj)
    response.status = status
    response['Content-Type'] = 'application/json'
    response.body = obj.to_json
  end

  def do_POST(request, response)
    data = JSON.parse(request.body || '{}')
    s = ->(k, max = 200) { data[k].is_a?(String) ? data[k].strip[0, max] : '' }

    m = PRICING_MATRIX[data['capacity'].to_i]
    stone, base, diseno = s.('stoneCode', 30), s.('baseCode', 30), s.('disenoCode', 30)
    unless m && m[:cubiertas].key?(stone) && m[:bases].key?(base) && m[:diseno].key?(diseno)
      return json(response, 400, error: { message: 'Configuración de mesa no válida.' })
    end

    name, phone, city = s.('name', 100), s.('phone', 30), s.('city', 60)
    calle, numero, colonia, cp = s.('calle', 120), s.('numero', 20), s.('colonia', 80), s.('cp', 10).gsub(/\D/, '')
    interior = s.('interior', 30)
    address = calle.empty? || numero.empty? || colonia.empty? || cp !~ /\A\d{5}\z/ ? '' :
              "#{calle} #{numero}#{interior.empty? ? '' : " Int. #{interior}"}, Col. #{colonia}, C.P. #{cp}"
    address += " (Ref: #{s.('referencias')})" unless address.empty? || s.('referencias').empty?
    email = s.('email', 120).downcase
    if data['action'] != 'cotizar' && [name, phone, city, address, email].any?(&:empty?) || data['action'] != 'cotizar' && email !~ /\A[^\s@]+@[^\s@]+\.[^\s@]+\z/
      return json(response, 400, error: { message: 'Faltan datos de contacto o de entrega.' })
    end

    lista = m[:base] + m[:cubiertas][stone] + m[:bases][base] + m[:diseno][diseno]
    modo = %w[apartado contado meses].include?(data['modoPago']) ? data['modoPago'] : 'apartado'
    codigo = s.('codigo', 30).upcase
    pct = modo == 'contado' ? PROMO_CODES.fetch(codigo, 0) : 0
    total = lista - (lista * pct / 100.0).round
    cobro = modo == 'apartado' ? (total * 0.25).round : total
    if data['action'] == 'cotizar'
      return json(response, 200, precioLista: lista, codigo: pct.positive? ? codigo : '', pct: pct, descuento: lista - total,
                  total: total, cobroHoy: cobro, saldo: total - cobro, modoPago: modo,
                  requiereContado: modo != 'contado' && PROMO_CODES.key?(codigo),
                  avisoCodigo: (!codigo.empty? && pct.zero?) ? 'Este código aplica solo pagando el total de contado.' : '',
                  codigosDisponibles: [{ codigo: 'CONTADO5', pct: 5, soloContado: true, label: '5% de descuento pagando el total de contado' }])
    end
    modelo = "Mesa #{data['capacity'].to_i} Personas (#{m[:dim]})"

    uri = URI.parse('https://api.stripe.com/v1/payment_intents')
    http = Net::HTTP.new(uri.host, uri.port)
    http.use_ssl = true
    req = Net::HTTP::Post.new(uri.path)
    req.basic_auth(STRIPE_SECRET_KEY, '')
    req.set_form_data(
      'amount' => (cobro * 100).to_s,
      'currency' => 'mxn',
      'payment_method_options[card][installments][enabled]' => (modo == 'meses').to_s,
      'receipt_email' => email,
      'payment_method_types[]' => 'card',
      'description' => "Orden Encinas Stone: #{modelo} (#{name})",
      'metadata[cliente]' => name, 'metadata[telefono]' => phone, 'metadata[correo]' => email,
      'metadata[ciudad]' => city, 'metadata[direccion]' => address,
      'metadata[modelo]' => modelo, 'metadata[base]' => base,
      'metadata[diseno]' => diseno, 'metadata[cubierta]' => stone,
      'metadata[total_mxn]' => total.to_s, 'metadata[modo_pago]' => modo,
      'metadata[pagado_mxn]' => cobro.to_s, 'metadata[saldo_pendiente_mxn]' => (total - cobro).to_s
    )
    res = JSON.parse(http.request(req).body)
    return json(response, 502, error: { message: 'No se pudo iniciar el pago con Stripe.' }) unless res['client_secret']

    json(response, 200, client_secret: res['client_secret'], amount: cobro, total: total, saldo: total - cobro, modoPago: modo)
  rescue => e
    json(response, 500, error: { message: e.message })
  end
end

server = WEBrick::HTTPServer.new(Port: PORT, DocumentRoot: File.dirname(__FILE__))
server.mount('/api/create-payment-intent', PaymentIntentServlet)
trap('INT') { server.shutdown }
puts "Server running on http://localhost:#{PORT}"
server.start
