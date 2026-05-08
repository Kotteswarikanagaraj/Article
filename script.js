/* ============================================================
   script.js — JavaHub: Learn Java Programming
   Handles: search, smooth scroll, navbar, modal, animations
   ============================================================ */

// ============================================================
// DATA — Article content used for search & modal
// ============================================================
const articles = [
  {
    id: 1,
    title: "Introduction to Java",
    category: "Beginner",
    keywords: ["intro", "basics", "variables", "types", "hello world", "jvm", "jdk", "syntax"],
    desc: "Dive into Java's origins, architecture, and core syntax.",
    content: {
      subtitle: "Start Your Java Journey",
      paragraphs: [
        "Java is a high-level, class-based, object-oriented programming language designed to have as few implementation dependencies as possible. It was created by James Gosling at Sun Microsystems and released in 1995.",
        "Understanding the Java ecosystem is the first step: the JDK (Java Development Kit) includes tools for developing Java programs, the JRE (Java Runtime Environment) runs them, and the JVM (Java Virtual Machine) is the engine that executes Java bytecode on any platform.",
        "Your first Java program will typically look like this — a class with a main method that prints text to the console. From there, you'll learn about primitive types, variables, operators, and control flow."
      ],
      highlights: [
        "Write Once, Run Anywhere — the JVM promise",
        "Strongly typed — catch errors at compile time",
        "Eight primitive types: byte, short, int, long, float, double, char, boolean",
        "Control flow: if-else, switch, for, while, do-while",
        "Arrays and basic I/O with System.out.println"
      ]
    }
  },
  {
    id: 2,
    title: "OOP Concepts",
    category: "Intermediate",
    keywords: ["oop", "classes", "objects", "inheritance", "polymorphism", "encapsulation", "abstraction", "interface"],
    desc: "Master the four pillars of Object-Oriented Programming in Java.",
    content: {
      subtitle: "The Four Pillars of OOP",
      paragraphs: [
        "Object-Oriented Programming (OOP) is a paradigm that organises software design around data, or objects, rather than functions and logic. Java is built from the ground up as an OOP language.",
        "Encapsulation bundles data and methods into a class, hiding internal state. Inheritance allows a class to extend another, reusing and specialising behaviour. Polymorphism lets objects of different classes be treated as instances of a common supertype. Abstraction hides complex details behind clean interfaces.",
        "Mastering OOP in Java means understanding how to model real-world concepts as classes, design clean inheritance hierarchies, and use interfaces and abstract classes effectively to write flexible, maintainable code."
      ],
      highlights: [
        "Encapsulation: private fields + public getters/setters",
        "Inheritance: extends keyword, method overriding",
        "Polymorphism: method overloading & runtime dispatch",
        "Abstraction: abstract classes and interfaces",
        "The SOLID principles for clean OOP design"
      ]
    }
  },
  {
    id: 3,
    title: "Exception Handling",
    category: "Intermediate",
    keywords: ["exception", "handling", "try", "catch", "finally", "errors", "throws", "custom"],
    desc: "Build robust, crash-proof applications with proper error handling.",
    content: {
      subtitle: "Writing Resilient Java Code",
      paragraphs: [
        "Exceptions are runtime events that disrupt normal program flow. Java has a rich exception hierarchy rooted at Throwable, split into Error (system problems) and Exception (recoverable issues).",
        "The try-catch-finally block is the backbone of exception handling. Code that may throw goes in try, handler code in catch, and cleanup code (like closing files) in finally — which runs whether or not an exception occurred.",
        "Checked exceptions must be declared or handled at compile time; unchecked exceptions (RuntimeException subclasses) do not. Creating custom exceptions by extending Exception allows you to model domain-specific error states clearly."
      ],
      highlights: [
        "try-catch-finally — the basic structure",
        "Checked vs Unchecked exceptions",
        "Multi-catch blocks: catch (IOException | SQLException e)",
        "try-with-resources for automatic cleanup",
        "Creating custom exception classes"
      ]
    }
  },
  {
    id: 4,
    title: "Collections Framework",
    category: "Intermediate",
    keywords: ["collections", "list", "map", "set", "arraylist", "hashmap", "hashset", "iterator", "framework"],
    desc: "Explore Java's powerful Collections API — ArrayList, HashMap, and more.",
    content: {
      subtitle: "Organise Data Like a Pro",
      paragraphs: [
        "The Java Collections Framework provides a unified architecture for storing and manipulating groups of objects. It includes interfaces (List, Set, Map, Queue), implementations, and algorithms.",
        "ArrayList and LinkedList implement List for ordered, indexed access. HashSet and TreeSet implement Set for unique elements. HashMap and TreeMap implement Map for key-value pairs. Choosing the right structure dramatically affects performance.",
        "The Collections utility class offers static methods like sort(), shuffle(), and binarySearch(). With Java Generics, collections are type-safe, eliminating ClassCastException at runtime and making code more readable."
      ],
      highlights: [
        "List: ArrayList (fast get) vs LinkedList (fast insert)",
        "Set: HashSet (O(1) lookup) vs TreeSet (sorted)",
        "Map: HashMap vs LinkedHashMap vs TreeMap",
        "Queue and Deque for FIFO/LIFO scenarios",
        "Iterators, for-each, and stream-based traversal"
      ]
    }
  },
  {
    id: 5,
    title: "Multithreading",
    category: "Advanced",
    keywords: ["multithreading", "threads", "concurrency", "parallel", "sync", "synchronization", "executor", "runnable"],
    desc: "Unlock the full power of modern CPUs with concurrent Java programming.",
    content: {
      subtitle: "Concurrency & Parallelism",
      paragraphs: [
        "Multithreading allows a program to perform multiple tasks concurrently, making efficient use of modern multi-core processors. Java has built-in support via the Thread class and Runnable interface.",
        "Thread lifecycle: New → Runnable → Running → Blocked/Waiting → Terminated. Synchronisation with the synchronized keyword prevents race conditions when threads share mutable state. The volatile keyword ensures visibility across threads.",
        "The java.util.concurrent package provides higher-level abstractions: ExecutorService for thread pools, Future for async results, CountDownLatch and Semaphore for coordination, and ConcurrentHashMap for thread-safe collections."
      ],
      highlights: [
        "Creating threads: extend Thread or implement Runnable",
        "synchronized methods and blocks",
        "wait(), notify(), notifyAll() for coordination",
        "ExecutorService and thread pools",
        "CompletableFuture for async pipelines (Java 8+)"
      ]
    }
  },
  {
    id: 6,
    title: "Streams & Lambda",
    category: "Advanced",
    keywords: ["streams", "lambda", "functional", "java8", "api", "optional", "method reference", "filter", "map"],
    desc: "Write cleaner Java with functional programming, Stream API, and lambdas.",
    content: {
      subtitle: "Functional Java Programming",
      paragraphs: [
        "Introduced in Java 8, lambda expressions and the Stream API brought functional programming capabilities to Java. Lambdas are concise representations of anonymous functions, enabling cleaner, more expressive code.",
        "The Stream API lets you process collections declaratively using pipelines of operations: filter(), map(), sorted(), collect(), reduce(). Streams can be sequential or parallel, the latter using ForkJoinPool for automatic parallelism.",
        "Optional<T> elegantly handles the absence of a value, replacing null checks with expressive chaining. Method references (ClassName::method) further reduce boilerplate when a lambda simply delegates to an existing method."
      ],
      highlights: [
        "Lambda syntax: (params) -> expression or block",
        "Functional interfaces: Predicate, Function, Consumer, Supplier",
        "Stream pipeline: source → intermediate ops → terminal op",
        "Collectors: toList(), groupingBy(), joining()",
        "Optional for null-safe programming"
      ]
    }
  }
];

// ============================================================
// NAVBAR: scroll effect + mobile menu toggle
// ============================================================
const navbar   = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
const mobileSearch = document.getElementById('mobileSearch');

// Add scrolled class for shadow
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  // Show/hide scroll-to-top button
  scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
});

// Hamburger toggles nav + mobile search
hamburger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  hamburger.classList.toggle('open', isOpen);
  mobileSearch.style.display = isOpen ? 'flex' : 'none';
});

// Close mobile nav when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('open');
    mobileSearch.style.display = 'none';
  });
});

// Active nav link on scroll (IntersectionObserver)
const sections = document.querySelectorAll('section[id], main[id], footer[id]');
const navLinkEls = document.querySelectorAll('.nav-link');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinkEls.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => observer.observe(s));

// ============================================================
// SEARCH FUNCTIONALITY
// ============================================================
const searchInput     = document.getElementById('searchInput');
const searchBtn       = document.getElementById('searchBtn');
const mobileSearchInput = document.getElementById('mobileSearchInput');
const mobileSearchBtn   = document.getElementById('mobileSearchBtn');
const searchOverlay   = document.getElementById('searchOverlay');
const searchResults   = document.getElementById('searchResults');
const cardsGrid       = document.getElementById('cardsGrid');
const noResults       = document.getElementById('noResults');
const cards           = document.querySelectorAll('.article-card');

/**
 * Filter article cards in the main grid by query string.
 * Shows/hides cards based on data-topic attribute match.
 */
function filterCards(query) {
  const q = query.trim().toLowerCase();
  let visible = 0;

  cards.forEach(card => {
    const topic = card.getAttribute('data-topic') || '';
    const title = card.querySelector('.card-title')?.textContent.toLowerCase() || '';
    const desc  = card.querySelector('.card-desc')?.textContent.toLowerCase() || '';
    const match = !q || topic.includes(q) || title.includes(q) || desc.includes(q);

    card.style.display = match ? '' : 'none';
    if (match) visible++;
  });

  noResults.style.display = visible === 0 ? 'flex' : 'none';
}

/**
 * Show dropdown search results above the articles section.
 */
function showSearchDropdown(query) {
  const q = query.trim().toLowerCase();
  if (!q) { searchOverlay.classList.remove('active'); return; }

  const matches = articles.filter(a =>
    a.title.toLowerCase().includes(q) ||
    a.keywords.some(k => k.includes(q)) ||
    a.desc.toLowerCase().includes(q)
  );

  if (matches.length === 0) {
    searchResults.innerHTML = `<div class="search-no-result">No articles found for "<strong>${query}</strong>"</div>`;
  } else {
    searchResults.innerHTML = matches.map(a => `
      <div class="search-result-item" onclick="openArticle('${a.title}')">
        <i class="fas fa-file-alt"></i>
        <div>
          <div class="search-result-title">${a.title}</div>
          <div class="search-result-desc">${a.desc}</div>
        </div>
      </div>
    `).join('');
  }
  searchOverlay.classList.add('active');
}

// Desktop search
searchInput.addEventListener('input', (e) => {
  filterCards(e.target.value);
  showSearchDropdown(e.target.value);
});
searchBtn.addEventListener('click', () => {
  filterCards(searchInput.value);
  showSearchDropdown(searchInput.value);
});
searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
    filterCards('');
  }
});

// Mobile search (mirrors desktop)
mobileSearchInput.addEventListener('input', (e) => {
  filterCards(e.target.value);
  showSearchDropdown(e.target.value);
});
mobileSearchBtn.addEventListener('click', () => {
  filterCards(mobileSearchInput.value);
  showSearchDropdown(mobileSearchInput.value);
});

// Close search overlay when clicking outside
document.addEventListener('click', (e) => {
  const inSearch = e.target.closest('.nav-search') ||
                   e.target.closest('.mobile-search') ||
                   e.target.closest('.search-overlay');
  if (!inSearch) searchOverlay.classList.remove('active');
});

// ============================================================
// ARTICLE MODAL
// ============================================================
const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');
const modalClose   = document.getElementById('modalClose');

/**
 * Opens the article modal for the given title.
 * Finds the article data and renders it.
 */
window.openArticle = function(title) {
  const art = articles.find(a => a.title === title);
  if (!art) return;

  const { content: c, category } = art;

  modalContent.innerHTML = `
    <span class="modal-accent">${category} · JavaHub Article</span>
    <h2>${art.title}</h2>
    <h3 style="color:var(--accent);font-family:var(--font-display);font-size:1rem;font-weight:600;margin-bottom:16px;">${c.subtitle}</h3>
    ${c.paragraphs.map(p => `<p>${p}</p>`).join('')}
    <h4 style="color:var(--text-primary);font-family:var(--font-display);margin:20px 0 10px;">Key Highlights</h4>
    <ul>${c.highlights.map(h => `<li>${h}</li>`).join('')}</ul>
    <div style="margin-top:24px;padding-top:20px;border-top:1px solid var(--border);">
      <p style="font-size:0.82rem;color:var(--text-muted);">Continue exploring more articles in our collection ↓</p>
    </div>
  `;

  // Close dropdown if open
  searchOverlay.classList.remove('active');

  modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
};

// Close modal
function closeModal() {
  modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}
modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
  if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ============================================================
// NEWSLETTER SUBSCRIBE
// ============================================================
const emailInput   = document.getElementById('emailInput');
const subscribeBtn = document.getElementById('subscribeBtn');
const subscribeMsg = document.getElementById('subscribeMsg');

subscribeBtn.addEventListener('click', () => {
  const val = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!val) {
    subscribeMsg.textContent = 'Please enter your email address.';
    subscribeMsg.className = 'subscribe-msg error';
    return;
  }
  if (!emailRegex.test(val)) {
    subscribeMsg.textContent = 'Please enter a valid email address.';
    subscribeMsg.className = 'subscribe-msg error';
    return;
  }

  // Simulate async subscription
  subscribeBtn.textContent = 'Subscribing…';
  subscribeBtn.disabled = true;

  setTimeout(() => {
    subscribeMsg.textContent = '🎉 You\'re subscribed! Welcome to JavaHub.';
    subscribeMsg.className = 'subscribe-msg success';
    emailInput.value = '';
    subscribeBtn.textContent = 'Subscribe';
    subscribeBtn.disabled = false;

    // Clear message after 5s
    setTimeout(() => { subscribeMsg.textContent = ''; }, 5000);
  }, 800);
});

// Also trigger on Enter key
emailInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') subscribeBtn.click();
});

// ============================================================
// SCROLL TO TOP
// ============================================================
const scrollTopBtn = document.getElementById('scrollTop');
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================================================
// CARD ENTRANCE ANIMATION (IntersectionObserver)
// ============================================================
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger each card's appearance
      entry.target.style.opacity = '0';
      entry.target.style.transform = 'translateY(30px)';
      entry.target.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'none';
      }, entry.target.dataset.delay || 0);

      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

// Assign staggered delays and observe
document.querySelectorAll('.article-card').forEach((card, i) => {
  card.dataset.delay = i * 80;
  cardObserver.observe(card);
});

// ============================================================
// SMOOTH SCROLL for all anchor links
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    }
  });
});

// ============================================================
// SIDEBAR category / topic links → filter cards
// ============================================================
document.querySelectorAll('.category-link').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const cat = link.querySelector('span:first-child')?.textContent.toLowerCase() || '';
    // Map category names to search terms
    const map = {
      'core java': 'intro',
      'oop design': 'oop',
      'data structures': 'collections',
      'algorithms': 'algorithm',
      'spring & frameworks': 'spring',
      'interview prep': 'interview'
    };
    const term = map[cat] || cat;
    searchInput.value = term;
    filterCards(term);
    document.getElementById('articles').scrollIntoView({ behavior: 'smooth' });
  });
});

document.querySelectorAll('.topic-tag').forEach(tag => {
  tag.addEventListener('click', (e) => {
    e.preventDefault();
    const term = tag.textContent.toLowerCase();
    searchInput.value = term;
    filterCards(term);
    showSearchDropdown(term);
    document.getElementById('articles').scrollIntoView({ behavior: 'smooth' });
  });
});

// ============================================================
// "Read More" / hero CTA smooth scroll (already via CSS)
// — also add a small ripple effect to primary buttons
// ============================================================
document.querySelectorAll('.btn-primary, .btn-read').forEach(btn => {
  btn.addEventListener('click', function(e) {
    // Create ripple
    const ripple = document.createElement('span');
    const rect   = this.getBoundingClientRect();
    ripple.style.cssText = `
      position:absolute;
      border-radius:50%;
      background:rgba(255,255,255,0.3);
      transform:scale(0);
      animation:rippleAnim 0.5s linear;
      width:${Math.max(rect.width, rect.height)}px;
      height:${Math.max(rect.width, rect.height)}px;
      left:${e.clientX - rect.left - rect.width/2}px;
      top:${e.clientY - rect.top  - rect.height/2}px;
      pointer-events:none;
    `;
    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 500);
  });
});

// Inject ripple keyframes dynamically
const style = document.createElement('style');
style.textContent = `@keyframes rippleAnim { to { transform:scale(2.5); opacity:0; } }`;
document.head.appendChild(style);

// ============================================================
// DOMContentLoaded: set initial states
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  // Make all cards visible by default (animation handles reveal)
  cards.forEach(c => { c.style.opacity = '0'; });
});

console.log('%c JavaHub 🚀 ', 'background:#f0a500;color:#0d0e14;font-weight:bold;font-size:14px;padding:6px 12px;border-radius:4px;');
console.log('%c Learn Java Programming — One Article at a Time ', 'color:#f0a500;font-size:11px;');
