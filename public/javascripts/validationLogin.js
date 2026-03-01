window.addEventListener('load', () => {
  const $inputEmail = document.querySelector('#correo');
  const $inputPass = document.querySelector('#password');
  const $errorEmail = document.querySelector('#errorEmail');
  const $errorPass = document.querySelector('#errorPass');
  const $form = document.querySelector('#form');
  const $errorForm = document.querySelector('#errorForm');
  const regExEmail = /^[-\w.%+]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,125}[A-Z]{2,63}$/i;
  const regExPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&])([A-Za-z\d$@$!%*?&]|[^ ]){6,12}$/;

  $inputEmail.addEventListener('blur', () => {
    const iconEmail = document.querySelector('.isEmail');
    switch (true) {
      case !$inputEmail.value.trim():
        $errorEmail.innerHTML = 'El campo email es obligatorio';
        iconEmail.classList.add('fa-times-circle');
        iconEmail.style.color = 'tomato';
        break;
      case !regExEmail.test($inputEmail.value):
        $errorEmail.innerHTML = 'Ingresa un email valido';
        iconEmail.classList.add('fa-times-circle');
        iconEmail.style.color = 'tomato';
        break;
      default:
        iconEmail.classList.remove('fa-times-circle');
        $errorEmail.innerHTML = '';
        iconEmail.classList.add('fa-check-circle');
        iconEmail.style.color = '';
        break;
    }
  });
  $inputPass.addEventListener('blur', () => {
    const iconPass = document.querySelector('.isPass');
    switch (true) {
      case !$inputPass.value.trim():
        $errorPass.innerHTML = 'Debes ingresar una contraseña ';
        /* iconPass.classList.add('fa-times-circle') */
        iconPass.style.color = 'tomato';
        break;
      case !regExPass.test($inputPass.value.trim()):
        $errorPass.innerHTML = 'La contraseña debe contener entre 6 y 12 caracteres, al menos una mayúscula, un número y un caracter especial ($%&/!)';
        /*   iconPass.classList.add('fa-times-circle') */
        iconPass.style.color = 'tomato';
        break;
      default:

        $errorPass.innerHTML = '';
        iconPass.style.color = '';

        break;
    }
  });

  $form.addEventListener('submit', function (e) {
    let error = false;
    e.preventDefault();
    const elementsForm = this.elements;
    for (let i = 0; i < elementsForm.length - 1; i++) {
      if (elementsForm[i].value === '') {
        elementsForm[i].classList.add('fa-times-circle');
        $errorForm.style.color = 'tomato';
        $errorForm.innerHTML = 'Los campos señalados son obligatorios';
        error = true;
      }
    }
    if (!error) {
      $form.submit();
    }
  });
});
