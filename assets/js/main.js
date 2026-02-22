/* assets/js/main.js */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Tailwind Configuration
    if (window.tailwind) {
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        brand: {
                            red: '#c4122d',
                            lightGray: '#f8f9fa',
                            darkGray: '#333333',
                        }
                    },
                    fontFamily: {
                        sans: ['Inter', 'sans-serif'],
                    },
                    borderRadius: {
                        'eight': '8px',
                    },
                    animation: {
                        'fade-in': 'fadeIn 0.5s ease-out',
                        'slide-up': 'slideUp 0.6s ease-out',
                    },
                    keyframes: {
                        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
                        slideUp: { '0%': { transform: 'translateY(10px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } }
                    }
                }
            }
        };
    }

    // 2. Content Database
    const pages = {
        "inicio": {
            title: "Introducción a la Unidad Uno",
            content: `
                <div class="space-y-8 animate-fade-in">
                    <div class="relative h-64 rounded-2xl overflow-hidden shadow-lg group">
                        <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Network Background">
                        <div class="absolute inset-0 bg-gradient-to-r from-brand-red/80 to-transparent flex items-center p-12">
                            <div class="text-white max-w-md">
                                <h1 class="text-4xl font-bold mb-4 slide-up">Bienvenido al Curso de Redes</h1>
                                <p class="text-lg opacity-90">Explora el mundo de la arquitectura web y las redes de datos desde sus fundamentos hasta su aplicación moderna.</p>
                            </div>
                        </div>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div class="space-y-4">
                            <h2 class="text-2xl font-bold text-gray-800 border-b-2 border-brand-red w-fit pb-1">¿Qué aprenderás en esta unidad?</h2>
                            <p class="text-gray-600 leading-relaxed">
                                Esta unidad introductoria establece las bases fundamentales para entender cómo funciona la web moderna. No solo veremos cables y conexiones, sino la arquitectura lógica que permite que el mundo esté interconectado.
                            </p>
                            <div class="grid grid-cols-2 gap-4">
                                <div class="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                                    <span class="text-3xl block mb-2">📡</span>
                                    <span class="text-xs font-bold text-brand-red uppercase">Infraestructura</span>
                                </div>
                                <div class="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                                    <span class="text-3xl block mb-2">🏗️</span>
                                    <span class="text-xs font-bold text-brand-red uppercase">Arquitectura</span>
                                </div>
                                <div class="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                                    <span class="text-3xl block mb-2">💻</span>
                                    <span class="text-xs font-bold text-brand-red uppercase">Desarrollo</span>
                                </div>
                                <div class="p-4 bg-gray-50 rounded-xl border border-gray-100 text-center">
                                    <span class="text-3xl block mb-2">🌐</span>
                                    <span class="text-xs font-bold text-brand-red uppercase">Protocolos</span>
                                </div>
                            </div>
                        </div>
                        <div class="bg-brand-red/5 p-8 rounded-3xl border border-brand-red/10 relative overflow-hidden group">
                            <div class="absolute -right-10 -bottom-10 opacity-10 group-hover:rotate-12 transition-transform duration-500">
                                <span class="text-[120px]">🛰️</span>
                            </div>
                            <h3 class="text-xl font-bold text-brand-red mb-4">Objetivo General</h3>
                            <p class="text-gray-700 italic text-sm leading-relaxed mb-6">
                                "Al finalizar la unidad, el estudiante tendrá la capacidad de identificar los componentes críticos de una red y comprender el flujo de datos en la arquitectura cliente-servidor, sentando las bases para el desarrollo web profesional."
                            </p>
                            <button onclick="location.hash='#introduccion-al-internet'" class="bg-brand-red text-white py-2 px-6 rounded-full font-bold text-sm shadow-md hover:shadow-lg hover:-translate-y-1 transition-all flex items-center">
                                Comenzar ahora <span class="ml-2">→</span>
                            </button>
                        </div>
                    </div>
                </div>
            `
        },
        "introduccion-al-internet": {
            title: "Introducción al Internet",
            content: `
                <div class="space-y-6 animate-fade-in">
                    <h2 class="text-3xl font-bold text-gray-800">Definiendo la Red de Redes</h2>
                    <p class="text-gray-600 border-l-4 border-brand-red pl-6 py-2 italic text-lg bg-gray-50">
                        "Internet no es solo una tecnología, es la infraestructura que soporta la sociedad de la información."
                    </p>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                        <div>
                            <p class="text-gray-700 leading-relaxed mb-4">
                                El Internet es una red global descentralizada de redes interconectadas que utilizan protocolos estándar (TCP/IP) para la comunicación. Su naturaleza abierta y su arquitectura de "extremo a extremo" han permitido una innovación sin precedentes.
                            </p>
                            <ul class="space-y-4">
                                <li class="flex items-start bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                                    <span class="bg-red-50 text-brand-red p-2 rounded-lg mr-4 font-bold">01</span>
                                    <div>
                                        <h4 class="font-bold">Descentralización</h4>
                                        <p class="text-xs text-gray-500">Sin una autoridad central, lo que garantiza resiliencia y libertad.</p>
                                    </div>
                                </li>
                                <li class="flex items-start bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                                    <span class="bg-red-50 text-brand-red p-2 rounded-lg mr-4 font-bold">02</span>
                                    <div>
                                        <h4 class="font-bold">Protocolos Estándar</h4>
                                        <p class="text-xs text-gray-500">Reglas comunes que permiten que dispositivos de cualquier fabricante se entiendan.</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div class="relative">
                            <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80" class="rounded-2xl shadow-xl w-full h-full object-cover" alt="Server Room">
                            <div class="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg text-center shadow-lg">
                                <span class="text-brand-red font-black text-xl">5B+</span>
                                <p class="text-[9px] uppercase font-bold text-gray-500">Usuarios Conectados</p>
                            </div>
                        </div>
                    </div>
                    <div class="mt-8 pt-8 border-t border-gray-100">
                        <h3 class="text-xl font-bold mb-4">Recurso Adicional</h3>
                        <div class="flex items-center space-x-4 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                            <span class="text-2xl">🌍</span>
                            <div>
                                <h4 class="font-bold text-sm text-blue-900">¿Cómo funciona el Internet?</h4>
                                <p class="text-xs text-blue-700 mb-2">Explora en profundidad este portal educativo externo.</p>
                                <a href="https://es.wikipedia.org/wiki/Internet" target="_blank" class="text-xs text-brand-red font-bold hover:underline">Acceder a Guía Completa →</a>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        "historia-breve": {
            title: "Crónicas del Mundo Digital",
            content: `
                <div class="space-y-8 animate-fade-in">
                    <h2 class="text-3xl font-bold text-gray-800">Línea de Tiempo: La Evolución de la Red</h2>
                    
                    <div class="relative pl-8 border-l-2 border-brand-red space-y-12 py-4">
                        <div class="relative">
                            <span class="absolute -left-[45px] top-0 bg-brand-red text-white text-[10px] px-2 py-1 rounded-full font-bold">1969</span>
                            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6">
                                <div class="flex-grow">
                                    <h3 class="text-xl font-bold text-brand-red mb-2">Nace ARPANET</h3>
                                    <p class="text-sm text-gray-600 leading-relaxed italic">El precursor de Internet. Se conectan por primera vez cuatro computadoras en universidades de EE.UU.</p>
                                </div>
                                <img src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=200&q=80" class="w-32 h-32 object-cover rounded-xl" alt="Classic Code">
                            </div>
                        </div>

                        <div class="relative">
                            <span class="absolute -left-[45px] top-0 bg-brand-red text-white text-[10px] px-2 py-1 rounded-full font-bold">1983</span>
                            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                <h3 class="text-xl font-bold text-brand-red mb-2">TCP/IP y DNS</h3>
                                <p class="text-sm text-gray-600">Se adopta TCP/IP como estándar global. También nace el DNS para que no tengamos que memorizar IPs numéricas (ej: google.com en vez de 142.250.x.x).</p>
                            </div>
                        </div>

                        <div class="relative">
                            <span class="absolute -left-[45px] top-0 bg-brand-red text-white text-[10px] px-2 py-1 rounded-full font-bold">1991</span>
                            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row-reverse gap-6">
                                <div class="flex-grow">
                                    <h3 class="text-xl font-bold text-brand-red mb-2">The Web: Tim Berners-Lee</h3>
                                    <p class="text-sm text-gray-600">Primer servidor web en el CERN. Nace el hipertexto (HTML) y el protocolo HTTP para navegar entre páginas.</p>
                                </div>
                                <img src="https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=200&q=80" class="w-32 h-32 object-cover rounded-xl" alt="Modern Tech">
                            </div>
                        </div>

                        <div class="relative">
                            <span class="absolute -left-[45px] top-0 bg-brand-red text-white text-[10px] px-2 py-1 rounded-full font-bold">1998</span>
                            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                <h3 class="text-xl font-bold text-brand-red mb-2">La Era de los Buscadores</h3>
                                <p class="text-sm text-gray-600">Fundación de Google. La información en la red comienza a ser indexada para ser encontrada fácilmente por cualquier usuario.</p>
                            </div>
                        </div>

                        <div class="relative">
                            <span class="absolute -left-[45px] top-0 bg-brand-red text-white text-[10px] px-2 py-1 rounded-full font-bold">2012</span>
                            <div class="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                                <h3 class="text-xl font-bold text-brand-red mb-2">Despliegue de IPv6</h3>
                                <p class="text-sm text-gray-600">Ante el agotamiento de direcciones IPv4, el mundo comienza la transición oficial al nuevo estándar IPv6.</p>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        "direccion-ip": {
            title: "Direccionamiento IP",
            content: `
                <div class="space-y-8 animate-fade-in">
                    <h2 class="text-3xl font-bold text-gray-800">El DNI de los Dispositivos</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div class="p-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-3xl text-white shadow-lg relative overflow-hidden">
                            <div class="absolute right-[-20%] top-[-20%] text-[150px] opacity-10">4</div>
                            <h3 class="text-2xl font-bold mb-4">IPv4</h3>
                            <p class="text-sm opacity-90 mb-6">Formato decimal de 32 bits. Limitado a 4.3 mil millones de direcciones.</p>
                            <div class="bg-white/20 p-4 rounded-xl font-mono text-center">192.168.1.1</div>
                        </div>
                        <div class="p-8 bg-gradient-to-br from-purple-500 to-purple-700 rounded-3xl text-white shadow-lg relative overflow-hidden">
                            <div class="absolute right-[-20%] top-[-20%] text-[150px] opacity-10">6</div>
                            <h3 class="text-2xl font-bold mb-4">IPv6</h3>
                            <p class="text-sm opacity-90 mb-6">Formato hexadecimal de 128 bits. Virtualmente infinito (3.4 x 10^38).</p>
                            <div class="bg-white/20 p-4 rounded-xl font-mono text-[10px] text-center">2001:0db8:85a3:0000:0000:8a2e:0370:7334</div>
                        </div>
                    </div>

                    <div class="bg-amber-50 p-6 rounded-2xl border border-amber-100 flex items-start space-x-4">
                        <span class="text-3xl">💡</span>
                        <div>
                            <h4 class="font-bold text-amber-900">¿Sabías qué?</h4>
                            <p class="text-sm text-amber-700">Las direcciones IP públicas son las que te identifican en Internet, mientras que las privadas solo existen dentro de tu red local (LAN).</p>
                        </div>
                    </div>
                </div>
            `
        },
        "modelo-osi": {
            title: "El Modelo OSI",
            content: `
                <div class="space-y-6 animate-fade-in text-gray-700">
                    <h2 class="text-3xl font-bold text-gray-800">Referencia Conceptal de 7 Capas</h2>
                    <p class="text-sm leading-relaxed">Imagina el modelo OSI como el camino que recorre una carta desde que la escribes hasta que llega al buzón de otra persona. Cada capa tiene una tarea específica para que el mensaje no se pierda.</p>
                    
                    <div class="flex flex-col space-y-4 max-w-3xl mx-auto">
                        <!-- Capa 7 -->
                        <div class="group relative bg-[#D32F2F] text-white p-6 rounded-xl shadow-md transition-all">
                            <div class="flex justify-between items-start mb-2">
                                <span class="font-black uppercase tracking-widest text-sm">7. Capa de Aplicación</span>
                                <span class="text-xs bg-black/20 px-2 py-1 rounded">Interfaz</span>
                            </div>
                            <p class="text-xs mb-2 italic">Es lo que tú ves. Tu navegador o cliente de correo.</p>
                            <p class="text-[11px] opacity-90">Protocolos: HTTP (Web), SMTP (Email), FTP (Archivos). Ejemplo: Cuando escribes una URL en Chrome.</p>
                        </div>

                        <!-- Capa 6 -->
                        <div class="group relative bg-[#E53935] text-white p-6 rounded-xl shadow-md transition-all">
                            <div class="flex justify-between items-start mb-2">
                                <span class="font-black uppercase tracking-widest text-sm">6. Capa de Presentación</span>
                                <span class="text-xs bg-black/20 px-2 py-1 rounded">Traductor</span>
                            </div>
                            <p class="text-xs mb-2 italic">Asegura que los datos sean legibles para ambos extremos.</p>
                            <p class="text-[11px] opacity-90">Se encarga del cifrado (seguridad), compresión de datos y formatos (JPEG, PNG, MP4).</p>
                        </div>

                        <!-- Capa 5 -->
                        <div class="group relative bg-[#F44336] text-white p-6 rounded-xl shadow-md transition-all">
                            <div class="flex justify-between items-start mb-2">
                                <span class="font-black uppercase tracking-widest text-sm">5. Capa de Sesión</span>
                                <span class="text-xs bg-black/20 px-2 py-1 rounded">Diálogo</span>
                            </div>
                            <p class="text-xs mb-2 italic">Establece, mantiene y finaliza la conexión.</p>
                            <p class="text-[11px] opacity-90">Como una operadora: se asegura de que la "llamada" entre dos computadoras se mantenga abierta mientras se transfieren datos.</p>
                        </div>

                        <!-- Capa 4 -->
                        <div class="group relative bg-[#546E7A] text-white p-6 rounded-xl shadow-md transition-all">
                            <div class="flex justify-between items-start mb-2">
                                <span class="font-black uppercase tracking-widest text-sm">4. Capa de Transporte</span>
                                <span class="text-xs bg-black/20 px-2 py-1 rounded">Logística</span>
                            </div>
                            <p class="text-xs mb-2 italic">Divide los datos en trozos pequeños llamados "segmentos".</p>
                            <p class="text-[11px] opacity-90">Protocolos: TCP (entrega garantizada) y UDP (rápido pero sin garantía). Usa números de PUERTO para saber a qué app va el dato.</p>
                        </div>

                        <!-- Capa 3 -->
                        <div class="group relative bg-[#1E88E5] text-white p-6 rounded-xl shadow-md transition-all">
                            <div class="flex justify-between items-start mb-2">
                                <span class="font-black uppercase tracking-widest text-sm">3. Capa de Red</span>
                                <span class="text-xs bg-black/20 px-2 py-1 rounded">Dirección</span>
                            </div>
                            <p class="text-xs mb-2 italic">Decide el mejor camino para enviar los datos (Enrutamiento).</p>
                            <p class="text-[11px] opacity-90">Aquí viven las direcciones IP. Los Routers operan en esta capa para mover paquetes a través de diferentes redes.</p>
                        </div>

                        <!-- Capa 2 -->
                        <div class="group relative bg-[#2196F3] text-white p-6 rounded-xl shadow-md transition-all">
                            <div class="flex justify-between items-start mb-2">
                                <span class="font-black uppercase tracking-widest text-sm">2. Capa de Enlace de Datos</span>
                                <span class="text-xs bg-black/20 px-2 py-1 rounded">Transferencia Local</span>
                            </div>
                            <p class="text-xs mb-2 italic">Prepara los datos para la transmisión física.</p>
                            <p class="text-[11px] opacity-90">Usa las direcciones MAC de las tarjetas de red. Los Switches trabajan aquí detectando errores y moviendo datos entre equipos cercanos.</p>
                        </div>

                        <!-- Capa 1 -->
                        <div class="group relative bg-[#4CAF50] text-white p-6 rounded-xl shadow-md transition-all">
                            <div class="flex justify-between items-start mb-2">
                                <span class="font-black uppercase tracking-widest text-sm">1. Capa Física</span>
                                <span class="text-xs bg-black/20 px-2 py-1 rounded">Hardware</span>
                            </div>
                            <p class="text-xs mb-2 italic">La transmisión real de bits (ceros y unos).</p>
                            <p class="text-[11px] opacity-90">Incluye cables (Ethemet, Fibra), voltajes eléctricos, señales de radio (Wi-Fi) y conectores físicos.</p>
                        </div>
                    </div>
                </div>
            `
        },
        "modelo-tcp-ip": {
            title: "El Modelo TCP/IP",
            content: `
                 <div class="space-y-6 animate-fade-in">
                    <h2 class="text-3xl font-bold text-gray-800">El Corazón de Internet</h2>
                    <p class="text-gray-600 leading-relaxed">A diferencia de OSI, TCP/IP es el modelo que realmente se usa en la práctica. Es más simple y se divide en 4 capas fundamentales que permiten que los datos viajen por todo el mundo.</p>
                    
                    <div class="space-y-6">
                        <div class="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
                            <h4 class="font-bold text-brand-red mb-2">1. Capa de Aplicación</h4>
                            <p class="text-xs text-gray-600 mb-2">Es donde las aplicaciones de usuario (como tu navegador) interactúan con la red.</p>
                            <p class="text-[11px] bg-gray-50 p-2 rounded">Protocolos: HTTP, DNS, SMTP, FTP. Equivale a las capas 5, 6 y 7 de OSI.</p>
                        </div>

                        <div class="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
                            <h4 class="font-bold text-gray-700 mb-2">2. Capa de Transporte</h4>
                            <p class="text-xs text-gray-600 mb-2">Gestiona la comunicación extremo a extremo de manera fiable o rápida.</p>
                            <p class="text-[11px] bg-gray-50 p-2 rounded">Protocolos: **TCP** (Garantiza que el mensaje llegue completo) y **UDP** (Ideal para video y juegos por su rapidez).</p>
                        </div>

                        <div class="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm border-l-4 border-blue-500">
                            <h4 class="font-bold text-blue-600 mb-2">3. Capa de Internet</h4>
                            <p class="text-xs text-gray-600 mb-2">Encargada de poner las direcciones origen/destino y decidir la ruta.</p>
                            <p class="text-[11px] bg-gray-50 p-2 rounded">Protocolo: **IP**. Aquí es donde ocurre el enrutamiento global.</p>
                        </div>

                        <div class="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
                            <h4 class="font-bold text-green-600 mb-2">4. Acceso a la Red</h4>
                            <p class="text-xs text-gray-600 mb-2">Define cómo se envían físicamente los datos a través del medio (cable, aire).</p>
                            <p class="text-[11px] bg-gray-50 p-2 rounded">Incluye Ethernet, Wi-Fi y la gestión de hardware físico.</p>
                        </div>
                    </div>
                 </div>
            `
        },
        "arquitectura-cliente-servidor": {
            title: "Cliente-Servidor",
            content: `
                <div class="space-y-6 animate-fade-in">
                    <h2 class="text-3xl font-bold text-gray-800">El Diálogo Web</h2>
                    <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80" class="w-full h-64 object-cover rounded-2xl shadow-lg mb-6" alt="Red Global y Servidores">
                    
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                            <div class="text-4xl mb-4">💻</div>
                            <h3 class="font-bold text-brand-red mb-2 text-xl">El Cliente</h3>
                            <p class="text-sm text-gray-600 leading-relaxed">Es quien solicita recursos o servicios. En el mundo web, suele ser tu navegador (Chrome, Safari) o una aplicación móvil.</p>
                        </div>
                        <div class="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                            <div class="text-4xl mb-4">🖥️</div>
                            <h3 class="font-bold text-brand-red mb-2 text-xl">El Servidor</h3>
                            <p class="text-sm text-gray-600 leading-relaxed">Es la computadora potente que "escucha" peticiones, procesa lógica y devuelve una respuesta con los datos solicitados.</p>
                        </div>
                    </div>

                    <div class="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                         <h4 class="font-bold text-blue-900 mb-4 flex items-center">
                            <span class="mr-2">🔄</span> Ciclo de Comunicación:
                         </h4>
                         <ol class="space-y-3 text-sm text-blue-800">
                            <li class="flex items-center"><span class="bg-blue-200 w-6 h-6 flex items-center justify-center rounded-full mr-3 text-xs font-bold">1</span> **Petición (Request):** El cliente pide algo (ej: "Dáme la página index.html").</li>
                            <li class="flex items-center"><span class="bg-blue-200 w-6 h-6 flex items-center justify-center rounded-full mr-3 text-xs font-bold">2</span> **Procesamiento:** El servidor verifica permisos y prepara los datos.</li>
                            <li class="flex items-center"><span class="bg-blue-200 w-6 h-6 flex items-center justify-center rounded-full mr-3 text-xs font-bold">3</span> **Respuesta (Response):** El servidor envía los datos solicitados de vuelta al cliente.</li>
                         </ol>
                    </div>
                </div>
            `
        },
        "arquitectura-de-tres-capas": {
            title: "Estructura en 3 Capas",
            content: `
                <div class="space-y-6 animate-fade-in">
                    <h2 class="text-3xl font-bold text-gray-800">Orden y Escalabilidad</h2>
                    <p class="text-gray-600">Para aplicaciones modernas, dividimos la responsabilidad en 3 grandes bloques:</p>
                    
                    <div class="space-y-4">
                        <div class="flex items-center space-x-6 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
                            <div class="p-4 bg-orange-100 text-orange-600 rounded-2xl font-black text-xl">1</div>
                            <div>
                                <h4 class="font-bold">Capa de Presentación</h4>
                                <p class="text-xs text-gray-500 italic">Lo que el usuario ve y toca (Frontend/Interfaz).</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-6 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
                            <div class="p-4 bg-green-100 text-green-600 rounded-2xl font-black text-xl">2</div>
                            <div>
                                <h4 class="font-bold">Capa de Aplicación</h4>
                                <p class="text-xs text-gray-500 italic">Lógica de negocio, validaciones y reglas (Backend).</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-6 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
                            <div class="p-4 bg-blue-100 text-blue-600 rounded-2xl font-black text-xl">3</div>
                            <div>
                                <h4 class="font-bold">Capa de Datos</h4>
                                <p class="text-xs text-gray-500 italic">Base de datos y almacenamiento persistente.</p>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        "http": {
            title: "Protocolo HTTP",
            content: `
                <div class="space-y-8 animate-fade-in">
                    <h2 class="text-3xl font-bold text-gray-800">HyperText Transfer Protocol</h2>
                    <p class="text-gray-600 leading-relaxed text-sm">HTTP es el protocolo sin estado que permite la transferencia de documentos de hipertexto (como HTML) en la web. Es la base de cualquier comunicación cliente-servidor.</p>

                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div class="space-y-4">
                            <h3 class="text-xl font-bold text-brand-red">Métodos Principales</h3>
                            <ul class="space-y-3">
                                <li class="p-3 bg-green-50 rounded-xl border border-green-100 text-xs">
                                    <strong class="text-green-700">GET:</strong> Se usa para solicitar datos del servidor. (Ej: Ver un perfil de usuario).
                                </li>
                                <li class="p-3 bg-blue-50 rounded-xl border border-blue-100 text-xs">
                                    <strong class="text-blue-700">POST:</strong> Se usa para enviar datos para que el servidor los procese. (Ej: Guardar un comentario).
                                </li>
                                <li class="p-3 bg-amber-50 rounded-xl border border-amber-100 text-xs">
                                    <strong class="text-amber-700">PUT/PATCH:</strong> Se usan para actualizar datos existentes.
                                </li>
                                <li class="p-3 bg-red-50 rounded-xl border border-red-100 text-xs">
                                    <strong class="text-red-700">DELETE:</strong> Se usa para eliminar un recurso.
                                </li>
                            </ul>
                        </div>

                        <div class="space-y-4">
                            <h3 class="text-xl font-bold text-gray-800">Códigos de Estado</h3>
                            <div class="grid grid-cols-2 gap-3 text-[10px]">
                                <div class="p-3 bg-gray-100 rounded-lg">
                                    <strong class="block text-green-600 text-xs">2xx (Éxito)</strong>
                                    200 OK: Todo salió bien.
                                </div>
                                <div class="p-3 bg-gray-100 rounded-lg">
                                    <strong class="block text-blue-600 text-xs">3xx (Redirección)</strong>
                                    301: Movido permanentemente.
                                </div>
                                <div class="p-3 bg-gray-100 rounded-lg">
                                    <strong class="block text-orange-600 text-xs">4xx (Error Cliente)</strong>
                                    404 Not Found: Página no existe.
                                </div>
                                <div class="p-3 bg-gray-100 rounded-lg">
                                    <strong class="block text-red-600 text-xs">5xx (Error Servidor)</strong>
                                    500: Fallo interno del servidor.
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="p-6 bg-gray-900 rounded-2xl shadow-xl">
                        <h4 class="text-white text-sm font-bold mb-4">Estructura de una Cabecera (Header)</h4>
                        <div class="font-mono text-[11px] text-green-400 space-y-1">
                            <p><span class="text-purple-400 font-bold">Accept-Language:</span> es-ES,es;q=0.9</p>
                            <p><span class="text-purple-400 font-bold">Content-Type:</span> application/json</p>
                            <p><span class="text-purple-400 font-bold">Cookie:</span> sessionid=abc123...</p>
                            <p class="text-gray-500 mt-2 italic">// Los headers dan información extra sobre la petición o el tipo de datos.</p>
                        </div>
                    </div>
                </div>
            `
        },
        "puertos-de-red": {
            title: "Puertos de Red",
            content: `
                <div class="space-y-6 animate-fade-in">
                    <h2 class="text-3xl font-bold text-gray-800">Puertas de Entrada Proceso a Proceso</h2>
                    <p class="text-sm text-gray-600 italic">"Si la IP es el edificio, el puerto es el número de la oficina."</p>
                    
                    <div class="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
                        <table class="w-full text-left text-sm">
                            <thead>
                                <tr class="bg-gray-50 font-bold border-b border-gray-100">
                                    <th class="p-4">Número</th>
                                    <th class="p-4">Servicio</th>
                                    <th class="p-4">Seguridad</th>
                                </tr>
                            </thead>
                            <tbody class="divide-y divide-gray-50">
                                <tr class="hover:bg-red-50 transition-colors">
                                    <td class="p-4 font-bold text-brand-red">80</td>
                                    <td class="p-4">HTTP (Web no segura)</td>
                                    <td class="p-4">❌</td>
                                </tr>
                                <tr class="hover:bg-green-50 transition-colors">
                                    <td class="p-4 font-bold text-green-600">443</td>
                                    <td class="p-4">HTTPS (Web segura)</td>
                                    <td class="p-4">✅</td>
                                </tr>
                                <tr class="hover:bg-blue-50 transition-colors">
                                    <td class="p-4 font-bold text-blue-600">22</td>
                                    <td class="p-4">SSH (Acceso remoto)</td>
                                    <td class="p-4">✅</td>
                                </tr>
                                <tr class="hover:bg-orange-50 transition-colors">
                                    <td class="p-4 font-bold text-orange-600">21</td>
                                    <td class="p-4">FTP (Archivos)</td>
                                    <td class="p-4">➖</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            `
        },
        "world-wide-web-www": {
            title: "World Wide Web",
            content: `
                <div class="space-y-6 animate-fade-in">
                    <h2 class="text-3xl font-bold text-gray-800">La Red de Hipertexto</h2>
                    <p class="text-gray-700 leading-relaxed">
                        A menudo confundida con Internet, la Web es solo uno de los muchos servicios que utiliza la infraestructura de Internet. Es el ecosistema de documentos y otros recursos, vinculados por hiperenlaces y URLs.
                    </p>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div class="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm text-center">
                            <div class="text-4xl mb-4">📍</div>
                            <h4 class="font-bold text-brand-red uppercase text-xs mb-2 tracking-widest">URL</h4>
                            <p class="text-[10px] text-gray-500">Uniform Resource Locator</p>
                        </div>
                        <div class="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm text-center">
                            <div class="text-4xl mb-4">📄</div>
                            <h4 class="font-bold text-brand-red uppercase text-xs mb-2 tracking-widest">HTML</h4>
                            <p class="text-[10px] text-gray-500">Document Markup</p>
                        </div>
                        <div class="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm text-center">
                            <div class="text-4xl mb-4">🔗</div>
                            <h4 class="font-bold text-brand-red uppercase text-xs mb-2 tracking-widest">HTTP</h4>
                            <p class="text-[10px] text-gray-500">Transfer Protocol</p>
                        </div>
                    </div>
                </div>
            `
        }
    };

    // 3. Router logic
    const mainContent = document.getElementById('main-content');
    const navLinks = document.querySelectorAll('.nav-link');

    function loadPage(hash) {
        const pageId = hash.replace('#', '') || 'inicio';
        const pageData = pages[pageId];

        // Cleanup previous state
        mainContent.innerHTML = '';
        navLinks.forEach(link => link.classList.remove('sidebar-active', 'bg-red-50', 'text-brand-red'));

        if (pageData) {
            // Smooth reveal
            mainContent.innerHTML = pageData.content;

            // Mark active nav
            const activeLink = document.querySelector(`.nav-link[href="#${pageId}"]`);
            if (activeLink) {
                activeLink.classList.add('sidebar-active', 'bg-red-50', 'text-brand-red');
            }

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            mainContent.innerHTML = `
                <div class="flex flex-col items-center justify-center h-full text-center space-y-4">
                    <span class="text-6xl">🔍</span>
                    <h2 class="text-2xl font-bold text-gray-800 tracking-tight">Próximamente</h2>
                    <p class="text-gray-500 max-w-md">Esta sección está siendo preparada con contenido enriquecido para tu aprendizaje. ¡Vuelve pronto!</p>
                    <button onclick="location.hash='#inicio'" class="text-brand-red font-bold hover:underline">Volver al inicio</button>
                </div>
            `;
        }
    }

    // Initialize
    window.addEventListener('hashchange', () => loadPage(location.hash));
    loadPage(location.hash);

    // Sidebar custom behavior (for mobile or transitions)
    const sidebar = document.getElementById('sidebar-nav');
    if (sidebar) {
        // Any specific sidebar logic here
    }
});
