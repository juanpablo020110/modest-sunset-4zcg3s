<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sunroof Coffee | Villavicencio</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Poppins:wght@300;400;600&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Poppins', sans-serif; }
        h1, h2 { font-family: 'Playfair Display', serif; }
        .hero-bg {
            background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), 
                        url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1350&q=80');
            background-size: cover;
            background-position: center;
        }
        .coffee-gradient {
            background: linear-gradient(135deg, #4b3621 0%, #2c1e12 100%);
        }
    </style>
</head>
<body class="bg-stone-50 text-stone-800">

    <header class="hero-bg h-[60vh] flex flex-col items-center justify-center text-center text-white px-4">
        <h1 class="text-5xl md:text-7xl mb-4">Sunroof Coffee</h1>
        <p class="text-xl md:text-2xl font-light italic text-stone-200">Donde el sabor y la productividad se encuentran</p>
        <div class="mt-8">
            <span class="bg-yellow-600 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-widest">Villavicencio, Meta</span>
        </div>
    </header>

    <main class="max-w-6xl mx-auto py-16 px-6">
        
        <div class="grid md:grid-cols-3 gap-12 text-center mb-20">
            <div class="p-6 bg-white rounded-xl shadow-sm border-t-4 border-yellow-700">
                <i class="fas fa-map-marker-alt text-3xl text-yellow-700 mb-4"></i>
                <h3 class="font-bold text-lg mb-2">Ubicación</h3>
                <p class="text-stone-600">Calle 20 #40-104<br>Cerca de Primavera Urbana</p>
            </div>
            <div class="p-6 bg-white rounded-xl shadow-sm border-t-4 border-yellow-700">
                <i class="fas fa-clock text-3xl text-yellow-700 mb-4"></i>
                <h3 class="font-bold text-lg mb-2">Horario</h3>
                <p class="text-stone-600">Lun - Sáb: 8:00 AM - 10:00 PM<br>Domingos: Cerrado</p>
            </div>
            <div class="p-6 bg-white rounded-xl shadow-sm border-t-4 border-yellow-700">
                <i class="fas fa-phone text-3xl text-yellow-700 mb-4"></i>
                <h3 class="font-bold text-lg mb-2">Contacto</h3>
                <p class="text-stone-600">+57 311 5845415<br>Villavicencio, Colombia</p>
            </div>
        </div>

        <section class="grid md:grid-cols-2 gap-16 items-center mb-20">
            <div>
                <h2 class="text-4xl mb-6 text-stone-900">Más que un café, un espacio de creación</h2>
                <p class="text-lg text-stone-600 leading-relaxed mb-6">
                    Sunroof Coffee destaca por ser un refugio acogedor en el corazón de Villavicencio. Ideal para quienes buscan un ambiente de <strong>coworking</strong>, reuniones de negocios o simplemente disfrutar de una tarde tranquila.
                </p>
                <ul class="space-y-3">
                    <li><i class="fas fa-check text-yellow-700 mr-2"></i> Zona de parqueo privada.</li>
                    <li><i class="fas fa-check text-yellow-700 mr-2"></i> Salones privados para eventos.</li>
                    <li><i class="fas fa-check text-yellow-700 mr-2"></i> Wi-Fi de alta velocidad.</li>
                    <li><i class="fas fa-check text-yellow-700 mr-2"></i> Ambiente climatizado y terraza.</li>
                </ul>
            </div>
            <div class="rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80" alt="Ambiente Cafetería">
            </div>
        </section>

        <section class="coffee-gradient text-white p-10 md:p-16 rounded-3xl shadow-xl">
            <h2 class="text-3xl text-center mb-12">Nuestra Carta Especial</h2>
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div class="border-b border-stone-600 pb-4">
                    <h4 class="font-bold text-yellow-500">Café Campesino</h4>
                    <p class="text-sm opacity-80">Tradicional con panela y especias de la casa.</p>
                </div>
                <div class="border-b border-stone-600 pb-4">
                    <h4 class="font-bold text-yellow-500">Picada Sunroof</h4>
                    <p class="text-sm opacity-80">Res, pollo, cerdo y acompañamientos locales.</p>
                </div>
                <div class="border-b border-stone-600 pb-4">
                    <h4 class="font-bold text-yellow-500">Torta de Amapola</h4>
                    <p class="text-sm opacity-80">Nuestra repostería artesanal más famosa.</p>
                </div>
                <div class="border-b border-stone-600 pb-4">
                    <h4 class="font-bold text-yellow-500">Nevados e Irlandés</h4>
                    <p class="text-sm opacity-80">Bebidas frías con texturas cremosas.</p>
                </div>
                <div class="border-b border-stone-600 pb-4">
                    <h4 class="font-bold text-yellow-500">Cócteles de Autor</h4>
                    <p class="text-sm opacity-80">Margaritas, Mojitos y combinaciones con café.</p>
                </div>
                <div class="border-b border-stone-600 pb-4">
                    <h4 class="font-bold text-yellow-500">Omelettes Premium</h4>
                    <p class="text-sm opacity-80">Desayunos completos con ingredientes frescos.</p>
                </div>
            </div>
        </section>
    </main>

    <footer class="bg-stone-900 text-stone-400 py-12 text-center">
        <p class="mb-4">© 2026 Sunroof Coffee Villavicencio - Información Informativa</p>
        <div class="flex justify-center space-x-6 text-xl">
            <a href="#" class="hover:text-yellow-600 transition-colors"><i class="fab fa-instagram"></i></a>
            <a href="#" class="hover:text-yellow-600 transition-colors"><i class="fab fa-facebook"></i></a>
            <a href="#" class="hover:text-yellow-600 transition-colors"><i class="fas fa-envelope"></i></a>
        </div>
    </footer>

</body>
</html>