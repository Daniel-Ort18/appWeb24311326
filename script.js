        // Función para verificar si un punto está en el conjunto de Mandelbrot
        function isMandelbrot(x, y) {
            const maxIterations = 1000;
            let real = x;
            let imag = y;
            
            for (let i = 0; i < maxIterations; i++) {
                const real2 = real * real;
                const imag2 = imag * imag;
                
                if (real2 + imag2 > 4) {
                    return i;
                }
                
                imag = 2 * real * imag + y;
                real = real2 - imag2 + x;
            }
            
            return maxIterations;
        }
        
        // Dibuja el conjunto de Mandelbrot con animación de 5 segundos
        function drawMandelbrot() {
            const canvas = document.getElementById("mandelbrotCanvas");
            const ctx = canvas.getContext("2d");
            
            const width = canvas.width;
            const height = canvas.height;
            
            const animationDuration = 3000; // 3 segundos en milisegundos
            const totalPixels = width * height;
            const startTime = Date.now();
            
            let currentPixel = 0;
            
            function animateFrame() {
                const elapsedTime = Date.now() - startTime;
                const progress = Math.min(elapsedTime / animationDuration, 1);
                const targetPixel = Math.floor(progress * totalPixels);
                
                // Dibujar un lote de píxeles por frame para rendimiento
                const pixelsPerFrame = Math.ceil(totalPixels / (animationDuration / 16)); // ~60 fps
                
                for (let i = 0; i < pixelsPerFrame && currentPixel < targetPixel; i++) {
                    const x = currentPixel % width;
                    const y = Math.floor(currentPixel / width);
                    
                    const real = (x - width / 2) * 4 / width;
                    const imag = (y - height / 2) * 4 / height;
                    
                    const value = isMandelbrot(real, imag);
                    
                    // Asignar color en función del número de iteraciones
                    const color = (value === 1000) ? "black" : `rgb(${value % 8 * 32}, ${value % 16 * 16}, ${value % 32 * 8})`;
                    
                    ctx.fillStyle = color;
                    ctx.fillRect(x, y, 1, 1);
                    
                    currentPixel++;
                }
                
                // Continuar la animación si no hemos terminado
                if (currentPixel < totalPixels) {
                    requestAnimationFrame(animateFrame);
                }
            }
            
            // Iniciar la animación
            animateFrame();
        }
        
        // Llamar a la función para dibujar el conjunto de Mandelbrot
        drawMandelbrot();