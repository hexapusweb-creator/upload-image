import './assets/styles/main.scss'

const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');

const previewContainer = document.getElementById('previewContainer');
const previewImage = document.getElementById('previewImage');

const uploadContent = document.getElementById('uploadContent');

const removeImage = document.getElementById('removeImage');

const fileName = document.getElementById('fileName');


//click card
uploadArea.addEventListener('click', () =>{
 fileInput.click();
});


// upload input onchenge
fileInput.addEventListener('change', (event) =>{
 const file = event.target.files[0];

 if(file){
  renderPreview(file);
 }

});

//Drag enter
uploadArea.addEventListener('dragover', (event) =>{
 event.preventDefault();
 uploadArea.classList.add('dragover');
});

// Drag leave
uploadArea.addEventListener('dragleave', () =>{
 uploadArea.classList.remove('dragover');
});

// Drop
uploadArea.addEventListener('drop', (event) =>{
 event.preventDefault();

 uploadArea.classList.remove('dragover');

 const file = event.dataTransfer.files[0];

 if(file && file.type.startsWith('image/')){
   renderPreview(file);
 }

});

function renderPreview(file) {
  const reader = new FileReader();

  reader.onload = (e) =>{
   previewImage.src = e.target.result;
   previewContainer.style.display = 'block';
   uploadContent.style.display = 'none';
   fileName.innerText = file.name;
  }

  reader.readAsDataURL(file);
}

// Remove image
removeImage.addEventListener('click', (event) =>{
 event.stopPropagation();
 previewImage.src = '';
 previewContainer.style.display = 'none';
 uploadContent.style.display = 'flex';
 fileInput.value = '';
 fileName.innerText = '';
})