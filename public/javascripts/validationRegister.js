function qs(element) {
  return document.querySelector(element);
}
window.addEventListener('load', () => {
  const $inputFirstName = qs('#firstName');
  const $firstNameErrors = qs('#errorFirstName');
  const $inputLastName = qs('#lastName');
  const $lastNameError = qs('#errorLastName');
  const $inputEmail = qs('#email');
  const $emailError = qs('#errorEmail');
  const $inputPassword = qs('#password');
  const $passwordError = qs('#errorPassword');
  const $inputRepeatPassword = qs('#password_repeat');
  const $passwordRepeatError = qs('#errorPasswordRepeat');
  const $inputAvatar = qs('#avatar');
  const $imgPreview = qs('#img-preview');
  const $avatarError = qs('#errorAvatar');
  const $inputTerms = qs('#terms');
  const $termsError = qs('#errorTerms');
  const $inputForm = qs('#form');
  const $submitError = qs('#submitError');
  const regExAlpha = /^[a-zA-Z\sñáéíóúü ]*$/;
  const regExDNI = /^[0-9]{7,8}$/;
  const regExNumber = /^[0-9]$/;
  const regExEmail = /^[-\w.%+]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,125}[A-Z]{2,63}$/i;
  const regExPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[$@$!%*?&])([A-Za-z\d$@$!%*?&]|[^ ]){6,12}$/;

  $inputFirstName.addEventListener('blur', () => {
    const icon = document.querySelector('.far');
    switch (true) {
      case !$inputFirstName.value.trim():
        $firstNameErrors.innerHTML = 'El campo nombre es obligatorio';
        icon.classList.add('fa-times-circle');
        icon.style.color = 'tomato';
        break;
      case $inputFirstName.value.trim().length < 3:
        $firstNameErrors.innerHTML = 'El campo nombre debe tener mas de 3 caracteres';
        icon.classList.add('fa-times-circle');
        icon.style.color = 'tomato';
        break;
      case !regExAlpha.test($inputFirstName.value):
        $firstNameErrors.innerHTML = 'Ingresa un nombre valido';
        break;
      default:
        icon.classList.remove('fa-times-circle');
        $firstNameErrors.innerHTML = '';
        icon.classList.add('fa-check-circle');
        icon.style.color = '';

        break;
    }
  });

  $inputLastName.addEventListener('blur', () => {
    const iconLN = document.querySelector('.lsNa');
    switch (true) {
      case !$inputLastName.value.trim():
        $lastNameError.innerHTML = 'El campo apellido es obligatorio';

        iconLN.classList.add('fa-times-circle');
        iconLN.style.color = 'tomato';
        break;
      case $inputLastName.value.trim().length < 3:
        $lastNameError.innerHTML = 'El campo apellido debe tener mas de 3 caracteres';
        iconLN.classList.add('fa-times-circle');
        iconLN.style.color = 'tomato';
        break;
      case !regExAlpha.test($inputLastName.value.trim()):
        $lastNameError.innerHTML = 'Ingresa un apellido valido';
        iconLN.classList.add('fa-times-circle');
        iconLN.style.color = 'tomato';
        break;
      default:
        iconLN.classList.remove('fa-times-circle');
        $lastNameError.innerHTML = '';
        iconLN.classList.add('fa-check-circle');
        iconLN.style.color = '';

        break;
    }
  });

  $inputEmail.addEventListener('blur', () => {
    const iconEmail = document.querySelector('.isEmail');
    switch (true) {
      case !$inputEmail.value.trim():
        $emailError.innerHTML = 'El campo email es obligatorio';
        iconEmail.classList.add('fa-times-circle');
        iconEmail.style.color = 'tomato';
        break;
      case !regExEmail.test($inputEmail.value):
        $emailError.innerHTML = 'Ingresa un email valido';
        iconEmail.classList.add('fa-times-circle');
        iconEmail.style.color = 'tomato';
        break;
      default:
        iconEmail.classList.remove('fa-times-circle');
        $emailError.innerHTML = '';
        iconEmail.classList.add('fa-check-circle');
        iconEmail.style.color = '';

        break;
    }
  });

  $inputPassword.addEventListener('blur', () => {
    const iconPass = document.querySelector('.isPass');
    switch (true) {
      case !$inputPassword.value.trim():
        $passwordError.innerHTML = 'Debes ingresar una contraseña ';
        /* iconPass.classList.add('fa-times-circle') */
        iconPass.style.color = 'tomato';
        break;
      case !regExPass.test($inputPassword.value.trim()):
        $passwordError.innerHTML = 'La contraseña debe contener entre 6 y 12 caracteres, al menos una mayúscula, un número y un caracter especial ($%&/!)';
        /*   iconPass.classList.add('fa-times-circle') */
        iconPass.style.color = 'tomato';
        break;
      default:

        $passwordError.innerHTML = '';
        iconPass.style.color = '';

        break;
    }
  });

  $inputRepeatPassword.addEventListener('blur', () => {
    const iconPass2 = document.querySelector('.isPass2');
    switch (true) {
      case !$inputRepeatPassword.value.trim():
        $passwordRepeatError.innerHTML = 'Repite tu contraseña ';
        iconPass2.classList.add('fa-times-circle');
        iconPass2.style.color = 'tomato';
        break;

      case $inputRepeatPassword.value !== $inputPassword.value:
        $passwordRepeatError.innerHTML = 'Las contraseñas no coinciden';
        iconPass2.classList.add('fa-times-circle');
        iconPass2.style.color = 'tomato';
        break;

      default:
        iconPass2.classList.remove('fa-times-circle');
        $passwordRepeatError.innerHTML = '';
        iconPass2.style.color = '';
        iconPass2.classList.add('fa-check-circle');
        break;
    }
  });

  $inputTerms.addEventListener('click', () => {
    $inputTerms.value = 'on';
    $inputTerms.classList.toggle('far');
    $inputTerms.classList.remove('fa-times-circle');
    $termsError.innerHTML = '';
  });

/*   $inputForm.addEventListener('submit', (e) => {
    let error = false;
    e.preventDefault();
    const elementsForm = this.elements;

    for (let i = 0; i < elementsForm.length - 1; i += 1) {
      if (elementsForm[i].value === '') {
        elementsForm[i].classList.add('fa-times-circle');
        $submitError.style.color = 'tomato';
        $submitError.innerHTML = 'Los campos señalados son obligatorios';
        error = true;
      }
    }

    if (!$inputTerms.checked) {
      $termsError.style.color = 'tomato';
      $termsError.innerHTML = 'Debes aceptar las bases y condiciones';
      error = true;
    }

    if (!error) {
      $inputForm.submit();
    }
  }); */

  $inputAvatar.addEventListener('change', () => {
    const filePath = $inputAvatar.value;
    const allowefExtensions = /(.jpg|.jpeg|.png)$/i;
    if (!allowefExtensions.exec(filePath)) {
      $avatarError.innerHTML = 'Carga un archivo de imagen valido(.jpg, .jpeg, .png)';
      $inputAvatar.value = '';
      $imgPreview.innerHTML = '';
      return false;
    }
    // image preview
    if ($inputAvatar.files && $inputAvatar.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        $imgPreview.innerHTML = ` <img src="${e.target.result}"/>`;
      };
      reader.readAsDataURL($inputAvatar.files[0]);
      $avatarError.innerHTML = '';
      $inputAvatar.classList.remove('is-invalid');
    }
  });
});
