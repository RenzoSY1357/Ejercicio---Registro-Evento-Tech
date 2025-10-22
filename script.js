document.addEventListener('DOMContentLoaded', () => {
    
    //SLIDER:
    const range = document.getElementById('range');
    const salida = document.getElementById('RangoValor');

    // ESTO FUNCIONA SOLO, PERO NO FUNCIONA BIEN, SI QUIERO QUE EL NUMERO SE MUEVA
    // RangoValor.textContent =range.value;

    // range.addEventListener('input', function(){
    //     rangeValue.textContent = range.value;
    // });

    function update() {
        const min = Number(range.min);
        const max = Number(range.max);
        const val = Number(range.value);
        const percent = ((val - min) / (max-min))*100;

        salida.textContent = val;

        salida.style.left = percent + '%';
    }

    update()
    range.addEventListener('input', update); //carga el porcentaje
    // input event: se ejecuta cuando el valor de un input cambia


    // VALIDADORES:
    const form = document.querySelector('form');

        //FUNCION ERROR
        function showError(ClaseEntrada, msg){
            
            ClaseEntrada.classList.add('error');
            // añade otra clase llamada error, para colorear el input de rojo

            // Mensaje de error
            const errorDiv = document.createElement('div');
                errorDiv.className = 'error-msg';
                errorDiv.style.color = 'red';
                errorDiv.style.fontSize = '0.95em';
                errorDiv.style.marginTop = '-0.8em';
            errorDiv.textContent = msg;

            // Añade el error div debajo del input que genero el error
            ClaseEntrada.parentNode.appendChild(errorDiv);
            // <div> <--- parent node of rpassword
            //         <label for="rpassword">Repite contraseña:</label>
            //         <input type="password" id="rpassword" name="rpassword" minlength="5" maxlength="25" required>
            //         <div class="error"></div> <-- appendChild to the parentnode
            // </div>
        }

    
    form.addEventListener('submit', function(e){

        // Refresca los errores
        document.querySelectorAll('.error-msg').forEach(el => el.remove()); //Filtra(remueve) todas las clases error-msg junto con su div "errorDiv"
        document.querySelectorAll('.error').forEach(el => el.classList.remove('error')); //Filtra(remueve) todas las clases error añadidas a un input/etc

        //VALIDADOR
        let valid = true;

        // Contraseña
        const pass = form.password.value;
        const rpass = form.rpassword.value;

        if(pass !== rpass){
            valid = false;
            showError(form.rpassword, 'Las contraseñas no coinciden');
        }


        // Terminos y condiciones
        const terminos  = form.terminos;
        
        if (!terminos.checked){
            valid = false;
            showError(terminos, 'Debes aceptar los terminos y condiciones');
        }

        // Comprobante obligatorio si es estudiante
        const entrada = form.entrada.value;
        const comprobante = form.comprobante;
        if (entrada === 'estudiante' && !comprobante.value){
            valid = false;
            showError(comprobante, 'Debes subir el comprobante de estudiante');
        }

        if(!valid){
            e.preventDefault();
        }
    });

})
