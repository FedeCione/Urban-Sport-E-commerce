function qs(element) {
  return document.querySelector(element);
}
window.addEventListener('load', () => {
  const $inputName = qs('#productName');
  const $nameErrors = qs('#errorName');
  const $inputBrand = qs('#product-brand');
  const $brandErrors = qs('#errorBrand');
  const $inputDescription = qs('#product-description');
  const $descriptionErrors = qs('#errorDescription');
  const $inputCategory = qs('#category-product');
  const $categoryErrors = qs('#errorCategory');
  const $inputColour = qs('#colour-product');
  const $colourErrors = qs('#errorColour');
  const $inputSize = qs('#size-product');
  const $sizeErrors = qs('#errorSize');
  const $inputPrice = qs('#price-product');
  const $priceErrors = qs('#errorPrice');
  const regExDiscount = /^([0-9]|[1-9][0-9]|100)$/;
  $inputDiscount = qs('#product-discount'),
  $discountErrors = qs('#errorDiscount'),
  $inputImage = qs('#images-files'),
  $imageErrors = qs('#errorImage'),
  $inputStock = qs('#stock'),
  $stockErrors = qs('#errorStock');

  $inputName.addEventListener('blur', () => {
    switch (true) {
      case !$inputName.value.trim():
        $nameErrors.innerHTML = 'El nombre del producto es obligatorio';
        break;
      case $inputName.value.trim().length < 3:
        $nameErrors.innerHTML = 'El nombre del producto debe tener mas de 3 caracteres';
        break;
      default:
        $nameErrors.innerHTML = '';
        break;
    }
  });

  $inputBrand.addEventListener('blur', () => {
    switch (true) {
      case !$inputBrand.value:
        $brandErrors.innerHTML = 'Debes seleccionar una marca';
        break;
      default:
        $brandErrors.innerHTML = '';
        break;
    }
  });

  $inputDescription.addEventListener('blur', () => {
    switch (true) {
      case !$inputDescription.value.trim():
        $descriptionErrors.innerHTML = 'Debes poner una descripcion del producto';
        break;
      case $inputDescription.value.trim().length < 20:
        $descriptionErrors.innerHTML = 'La descripcion debe ser de minimo 20 caracteres';
        break;
      default:
        $descriptionErrors.innerHTML = '';
        break;
    }
  });

  $inputCategory.addEventListener('blur', () => {
    switch (true) {
      case !$inputCategory.value:
        $categoryErrors.innerHTML = 'Debes seleccionar una categoria';
        break;
      default:
        $categoryErrors.innerHTML = '';
        break;
    }
  });

  $inputColour.addEventListener('blur', () => {
    switch (true) {
      case !$inputColour.value:
        $colourErrors.innerHTML = 'Debes seleccionar un color';
        break;
      default:
        $colourErrors.innerHTML = '';
        break;
    }
  });

  $inputSize.addEventListener('blur', () => {
    switch (true) {
      case !$inputSize.value:
        $sizeErrors.innerHTML = 'Debes seleccionar un talle';
        break;
      default:
        $sizeErrors.innerHTML = '';
        break;
    }
  });

  $inputPrice.addEventListener('blur', () => {
    switch (true) {
      case !$inputPrice.value.trim():
        $priceErrors.innerHTML = 'Debes ingresar el precio del producto';
        break;
      default:
        $priceErrors.innerHTML = '';
        break;
    }
  });

  $inputDiscount.addEventListener('blur', () => {
    switch (true) {
      case !$inputDiscount.value.trim():
        $discountErrors.innerHTML = 'Debes ingresar el descuento del producto(0%-100%)';
        break;
      case !regExDiscount.test($inputDiscount.value):
        $discountErrors.innerHTML = 'Debes ingresar un valor entre 0% y 100%';
        break;
      default:
        $discountErrors.innerHTML = '';
        break;
    }
  });

  $inputImage.addEventListener('change', () => {
    const filePath = $inputImage.value;
    const allowedExtensions = /(.jpg|.jpeg|.png)$/i;
    const maxSize = 5242880; // 5 Megabytes
    if ($inputImage.value.length === 0) {
      $imageErrors.innerHTML = 'Debes cargar al menos una imagen del producto';
      return false;
    }
    if (!allowedExtensions.exec(filePath)) {
      $imageErrors.innerHTML = 'Solo imagenes con las siguientes extensiones (.jpg, .jpeg, .png)';
      $inputImage.value = '';
      return false;
    }
    $imageErrors.innerHTML = '';
    return true;
  });

  $inputStock.addEventListener('blur', () => {
    switch (true) {
      case !$inputStock.value.trim():
        $stockErrors.innerHTML = 'Debes ingresar el stock del producto';
        break;
      default:
        $stockErrors.innerHTML = '';
        break;
    }
    if (isNaN($inputStock.value)) {
      $stockErrors.innerHTML = 'Debes ingresar un valor numerico';
    }
  });
});
