const openBtn = document.querySelector(".add-task-btn");
const modal = document.querySelector(".modal-overlay");
const closeBtn = document.querySelector(".close-btn");
const cancelBtn = document.querySelector(".cancel-btn")

openBtn.addEventListener("click", () => {
    modal.style.display = "flex";
})

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
})

cancelBtn.addEventListener("click",()=>{
    modal.style.display = "none"
})