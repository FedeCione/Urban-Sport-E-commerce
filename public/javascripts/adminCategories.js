const $subcategoriesSelect = document.querySelector('.subcategorySelect');
const $categoriesSelect = document.querySelector('.categorySelect');

function handlerCategory(id) {
  fetch(`/api/categories/${id}`)
    .then((res) => res.json())
    .then((result) => {
      const category = result.data;
      const { subcategories } = category;
      for (let index = 0; index < subcategories.length; index += 1) {
        $subcategoriesSelect.innerHTML += `<option value="${subcategories[index].id}">${subcategories[index].name}</option>`;
      }
    });
}

$categoriesSelect.addEventListener('change', (e) => {
  $subcategoriesSelect.innerHTML = '';
  handlerCategory(e.target.value);
});
