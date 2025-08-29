document.addEventListener("DOMContentLoaded", function () {
	const choices = document.querySelectorAll(".button");

	choices.forEach((choice) => {
		choice.addEventListener("click", function () {
			choices.forEach((btn) => btn.classList.remove("selected"));
			this.classList.add("selected");
		});
	});
});