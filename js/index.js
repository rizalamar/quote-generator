import getRandomQuote from "./api.js";

// DOM Elements
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");
const copyQuoteBtn = document.getElementById("copy-quote-btn");
const shareQuoteBtn = document.getElementById("share-quote-btn");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

// State untuk menyimpan quote saat ini
let currentQuote = null;

// Function untuk menampilkan loading state
function showLoading() {
	loading.classList.remove("hidden");
	error.classList.add("hidden");
	newQuoteBtn.disabled = true;
	copyQuoteBtn.disabled = true;
	shareQuoteBtn.disabled = true;
}

// Function untuk hide loading state
function hideLoading() {
	loading.classList.add("hidden");
	newQuoteBtn.disabled = false;
}

// Function untuk menampilkan error
function showError(message = "Failed to load quote. Please try again.") {
	error.classList.remove("hidden");
	error.querySelector("p").textContent = message;
	hideLoading();
}

// Function untuk menampilkan quote baru
async function displayNewQuote() {
	try {
		showLoading();

		const quotes = await getRandomQuote();

		if (quotes && quotes.length > 0) {
			const quote = quotes[0];
			currentQuote = quote;

			// Update DOM
			quoteText.textContent = quote.quote;
			quoteAuthor.textContent = `— ${quote.author}`;

			// Enable action buttons
			copyQuoteBtn.disabled = false;
			shareQuoteBtn.disabled = false;

			hideLoading();
			error.classList.add("hidden");
		} else {
			showError("No quotes found. Please try again.");
		}
	} catch (err) {
		console.error("Error fetching quote:", err);
		showError(
			"Failed to load quote. Please check your internet connection."
		);
	}
}

// Function untuk copy quote ke clipboard
async function copyQuote() {
	if (!currentQuote) return;

	const quoteTextToCopy = `"${currentQuote.quote}" — ${currentQuote.author}`;

	try {
		await navigator.clipboard.writeText(quoteTextToCopy);

		// Feedback visual
		const originalText = copyQuoteBtn.textContent;
		copyQuoteBtn.textContent = "Copied!";
		copyQuoteBtn.classList.add("bg-green-500", "text-white");

		setTimeout(() => {
			copyQuoteBtn.textContent = originalText;
			copyQuoteBtn.classList.remove("bg-green-500", "text-white");
		}, 2000);
	} catch (err) {
		console.error("Failed to copy:", err);

		// Show feedback
		copyQuoteBtn.textContent = "Copied!";
		setTimeout(() => {
			copyQuoteBtn.textContent = "Copy Quote";
		}, 2000);
	}
}

// Function untuk share quote
async function shareQuote() {
	if (!currentQuote) return;

	const shareText = `"${currentQuote.quote}" — ${currentQuote.author}`;

	if (navigator.share) {
		try {
			await navigator.share({
				text: shareText,
			});
		} catch (err) {
			if (err.name === "AbortError") {
				console.log("Share operation wes cancelled by user");
				return;
			}
			console.error("Share failed:", err);
		}
	} else {
		// Fallback ke copy
		await copyQuote();
		alert(
			"Quote copied to clipboard! (Sharing not supported on this device)"
		);
	}
}

// Event Listeners
newQuoteBtn.addEventListener("click", displayNewQuote);
copyQuoteBtn.addEventListener("click", copyQuote);
shareQuoteBtn.addEventListener("click", shareQuote);

// Load quote pertama kali saat halaman dimuat
displayNewQuote();
