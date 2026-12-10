// 1. АНИМАЦИЯ ПОЯВЛЕНИЯ ЭЛЕМЕНТОВ ПРИ СКРОЛЛЕ
function reveal() {
	var reveals = document.querySelectorAll(".reveal");

	for (var i = 0; i < reveals.length; i++) {
		var windowHeight = window.innerHeight;
		var elementTop = reveals[i].getBoundingClientRect().top;
		var elementVisible = 100;

		if (elementTop < windowHeight - elementVisible) {
			reveals[i].classList.add("active");
		}
	}
}

window.addEventListener("scroll", reveal);
document.addEventListener("DOMContentLoaded", reveal);

// 2. УПРАВЛЕНИЕ МОДАЛЬНЫМ ОКНОМ ПРАЙСА
const priceModal = document.getElementById("priceModal");
const closePriceBtn = document.getElementById("closePrice");

document.querySelectorAll(".open-prices").forEach((btn) => {
	btn.addEventListener("click", () => {
		priceModal.classList.add("active");
		document.body.style.overflow = "hidden";
	});
});

function closePriceModal() {
	priceModal.classList.remove("active");
	document.body.style.overflow = "";
}

closePriceBtn.addEventListener("click", closePriceModal);

window.addEventListener("click", (e) => {
	if (e.target === priceModal) {
		closePriceModal();
	}
});

document.addEventListener("keydown", (e) => {
	if (e.key === "Escape") {
		closePriceModal();
	}
});
