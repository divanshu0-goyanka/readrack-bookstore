const books = [
  {
    title: "Atomic Habits",
    price: 499,
    category: "Self-Help",
    image: "https://m.media-amazon.com/images/I/91bYsX41DVL.jpg",
    rating: 4.8,
    review: "A practical guide to building good habits and breaking bad ones."
  },
  {
    title: "The Alchemist",
    price: 399,
    category: "Fiction",
    image: "https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg",
    rating: 4.5,
    review: "A magical story about following your dreams and destiny."
  },
  {
    title: "Ikigai",
    price: 299,
    category: "Self-Help",
    image: "https://m.media-amazon.com/images/I/81l3rZK4lnL.jpg",
    rating: 4.4,
    review: "Discover the Japanese secret to a long and happy life."
  },
  {
    title: "Steve Jobs",
    price: 550,
    category: "Biography",
    image: "https://m.media-amazon.com/images/I/81VStYnDGrL.jpg",
    rating: 4.7,
    review: "A compelling biography of the visionary Apple co-founder."
  },
  {
    title: "Sapiens",
    price: 450,
    category: "Biography",
    image: "https://m.media-amazon.com/images/I/713jIoMO3UL.jpg",
    rating: 4.6,
    review: "A brief history of humankind from evolution to modern society."
  },
  {
    title: "Rich Dad Poor Dad",
    price: 350,
    category: "Self-Help",
    image: "https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg",
    rating: 4.5,
    review: "Learn financial literacy and wealth-building strategies."
  },
  {
    title: "The Psychology of Money",
    price: 499,
    category: "Self-Help",
    image: "https://m.media-amazon.com/images/I/71g2ednj0JL.jpg",
    rating: 4.6,
    review: "Timeless lessons on wealth, greed, and happiness."
  },
  {
    title: "Wings of Fire",
    price: 299,
    category: "Biography",
    image: "https://m.media-amazon.com/images/I/81drfTT9ZfL.jpg",
    rating: 4.7,
    review: "An inspiring autobiography of Dr. A.P.J. Abdul Kalam."
  },
  {
    title: "Harry Potter and the Sorcerer's Stone",
    price: 599,
    category: "Fiction",
    image: "https://m.media-amazon.com/images/I/81YOuOGFCJL.jpg",
    rating: 4.9,
    review: "The magical beginning of the beloved Harry Potter series."
  },
  {
    title: "The Subtle Art of Not Giving a F*ck",
    price: 399,
    category: "Self-Help",
    image: "https://m.media-amazon.com/images/I/71QKQ9mwV7L.jpg",
    rating: 4.3,
    review: "A counterintuitive approach to living a good life."
  },
  {
    title: "Think and Grow Rich",
    price: 349,
    category: "Self-Help",
    image: "https://m.media-amazon.com/images/I/81dQwQlmAXL.jpg",
    rating: 4.4,
    review: "Classic principles for achieving personal and financial success."
  },
  {
    title: "The Power of Your Subconscious Mind",
    price: 299,
    category: "Self-Help",
    image: "https://m.media-amazon.com/images/I/71sBtM3Yi5L.jpg",
    rating: 4.5,
    review: "Unlock the potential of your subconscious to transform your life."
  },
  {
    title: "A Brief History of Time",
    price: 499,
    category: "Science",
    image: "https://m.media-amazon.com/images/I/71UypkUjStL.jpg",
    rating: 4.6,
    review: "Stephen Hawking's classic on cosmology and the universe."
  },
  {
    title: "The Theory of Everything",
    price: 399,
    category: "Science",
    image: "https://m.media-amazon.com/images/I/71p2xkU7YIL.jpg",
    rating: 4.5,
    review: "Exploring the origins and fate of the universe."
  },
  {
    title: "The Diary of a Young Girl",
    price: 299,
    category: "Biography",
    image: "https://m.media-amazon.com/images/I/81eB+7+CkUL.jpg",
    rating: 4.8,
    review: "Anne Frank's poignant account of life during the Holocaust."
  },
  {
    title: "The Great Gatsby",
    price: 349,
    category: "Fiction",
    image: "https://m.media-amazon.com/images/I/81af+MCATTL.jpg",
    rating: 4.4,
    review: "A tragic tale of love, wealth, and the American dream."
  },
  {
    title: "1984",
    price: 399,
    category: "Fiction",
    image: "https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg",
    rating: 4.6,
    review: "A chilling dystopian novel about surveillance and control."
  },
  {
    title: "To Kill a Mockingbird",
    price: 449,
    category: "Fiction",
    image: "https://m.media-amazon.com/images/I/81OdwZ9yJzL.jpg",
    rating: 4.8,
    review: "A powerful story of justice and racial inequality."
  },
  {
    title: "Becoming",
    price: 599,
    category: "Biography",
    image: "https://m.media-amazon.com/images/I/81h2gWPTYJL.jpg",
    rating: 4.7,
    review: "Michelle Obama's inspiring memoir of personal growth."
  },
  {
    title: "Educated",
    price: 499,
    category: "Biography",
    image: "https://m.media-amazon.com/images/I/81WojUxbbFL.jpg",
    rating: 4.7,
    review: "A memoir about breaking free from a survivalist upbringing."
  }
];




let cart = JSON.parse(localStorage.getItem("readrackCart")) || [];

const bookList = document.getElementById("bookList");
const cartModal = document.getElementById("cartModal");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

function saveCart() {
  localStorage.setItem("readrackCart", JSON.stringify(cart));
}

function renderBooks() {
  bookList.innerHTML = "";
  const searchTerm = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm);
    const matchesCategory = selectedCategory === "all" || book.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  filteredBooks.forEach((book, index) => {
    const fullStars = Math.floor(book.rating);
    const halfStar = book.rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;

    const roundedRating = Math.round(book.rating);
const starIcons =
  "★".repeat(roundedRating) +
  "☆".repeat(5 - roundedRating);


    const div = document.createElement("div");
    div.className = "book";
    div.innerHTML = `
    <img src="${book.image}" alt="${book.title}" />
    <h3>${book.title}</h3>
    <p>₹${book.price}</p>
    <p>${starIcons}</p>
    <p><em>"${book.review}"</em></p>
    <p><small>${book.category}</small></p>
    <button onclick="addToCart(${index})">Add to Cart</button>
  `;
  
    bookList.appendChild(div);
  });
}

function addToCart(index) {
  const existing = cart.find(item => item.title === books[index].title);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...books[index], quantity: 1 });
  }
  saveCart();
  alert(`${books[index].title} added to cart`);
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;
  cart.forEach((item, i) => {
    total += item.price * item.quantity;
    const li = document.createElement("li");
    li.innerHTML = `
      ${item.title} - ₹${item.price} x ${item.quantity}
      <button onclick="removeFromCart(${i})">❌</button>
    `;
    cartItems.appendChild(li);
  });
  cartTotal.textContent = total;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  renderCart();
}

document.getElementById("viewCartBtn").addEventListener("click", () => {
  renderCart();
  cartModal.classList.remove("hidden");
});

document.getElementById("closeCartBtn").addEventListener("click", () => {
  cartModal.classList.add("hidden");
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  alert("Thank you for your purchase!");
  cart = [];
  saveCart();
  cartModal.classList.add("hidden");
});

searchInput.addEventListener("input", renderBooks);
categoryFilter.addEventListener("change", renderBooks);

renderBooks();
