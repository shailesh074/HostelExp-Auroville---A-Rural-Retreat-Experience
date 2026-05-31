/**
 * ==========================================================================
 * HostelExp Auroville — Award-Winning Luxury Real Interactive Javascript Engine
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  
  // Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // --------------------------------------------------------------------------
  // 1. Cinematic Preloader with Simulated Progress
  // --------------------------------------------------------------------------
  const preloader = document.getElementById("preloader");
  const progressLine = document.getElementById("preloader-progress");
  let progressCount = 0;

  const progressInterval = setInterval(() => {
    progressCount += Math.floor(Math.random() * 25) + 5;
    if (progressCount >= 100) {
      progressCount = 100;
      clearInterval(progressInterval);
      
      // Delay fade out for cinematic comfort
      setTimeout(() => {
        preloader.classList.add("fade-out");
        triggerHeroEntrances();
      }, 600);
    }
    progressLine.style.width = `${progressCount}%`;
  }, 120);

  // Trigger hero animation cascades on load
  function triggerHeroEntrances() {
    const fadeEls = document.querySelectorAll(".fade-up-init");
    fadeEls.forEach((el, index) => {
      setTimeout(() => {
        el.classList.add("fade-up-active");
      }, index * 200);
    });
  }

  // --------------------------------------------------------------------------
  // 2. High-End Web Audio Ambient Soundscape Synthesizer (No External Files)
  // --------------------------------------------------------------------------
  let audioCtx = null;
  let ambientOscillator = null;
  let ambientGainNode = null;
  let chimesInterval = null;
  let isSoundPlaying = false;
  const soundBtn = document.getElementById("sound-toggle");

  function initAmbientAudio() {
    try {
      // Create audio context
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContext();
      
      // Create gain controller for soft master volume
      ambientGainNode = audioCtx.createGain();
      ambientGainNode.gain.setValueAtTime(0.06, audioCtx.currentTime); // very soft
      
      // Synthesize deep natural drone hum (represents forest/wind)
      ambientOscillator = audioCtx.createOscillator();
      ambientOscillator.type = "sine";
      ambientOscillator.frequency.value = 110; // A2 note: warm, grounding
      
      // Filter for warm woody low-pass effect
      const lowpassFilter = audioCtx.createBiquadFilter();
      lowpassFilter.type = "lowpass";
      lowpassFilter.frequency.value = 300;

      // Connect nodes
      ambientOscillator.connect(lowpassFilter);
      lowpassFilter.connect(ambientGainNode);
      ambientGainNode.connect(audioCtx.destination);
      
      ambientOscillator.start();

      // Trigger periodic soft wind-chimes (meditative random high notes)
      chimesInterval = setInterval(() => {
        if (!isSoundPlaying || audioCtx.state === "suspended") return;
        playMeditationChime();
      }, 5000);

    } catch (e) {
      console.warn("Web Audio API not supported in this environment.", e);
    }
  }

  // Synthesizes a delicate, sparkling crystal chime hit
  function playMeditationChime() {
    if (!audioCtx) return;
    
    const frequencies = [440, 554.37, 659.25, 880, 987.77, 1108.73]; // Pentatonic A major scale: pure harmony
    const randomFreq = frequencies[Math.floor(Math.random() * frequencies.length)];
    
    const chimeOsc = audioCtx.createOscillator();
    const chimeGain = audioCtx.createGain();
    
    chimeOsc.type = "triangle";
    chimeOsc.frequency.value = randomFreq;
    
    chimeGain.gain.setValueAtTime(0, audioCtx.currentTime);
    chimeGain.gain.linearRampToValueAtTime(0.04, audioCtx.currentTime + 0.1);
    chimeGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 4.5); // long decay
    
    // Low pass filter to make chimes extra velvety
    const chimeFilter = audioCtx.createBiquadFilter();
    chimeFilter.type = "lowpass";
    chimeFilter.frequency.value = 800;

    chimeOsc.connect(chimeFilter);
    chimeFilter.connect(chimeGain);
    chimeGain.connect(audioCtx.destination);
    
    chimeOsc.start();
    chimeOsc.stop(audioCtx.currentTime + 5.0);
  }

  // Synthesize soft feedback chime on booking success
  function playSuccessGong() {
    if (!audioCtx) return;
    
    // Check if context suspended due to browser policy
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    
    const gongGain = audioCtx.createGain();
    gongGain.gain.setValueAtTime(0, audioCtx.currentTime);
    gongGain.gain.linearRampToValueAtTime(0.2, audioCtx.currentTime + 0.05);
    gongGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 6.0); // long meditative dome vibe
    gongGain.connect(audioCtx.destination);
    
    // Stack clean harmonics for physical metal bowl feel
    const roots = [220, 330, 440, 554];
    roots.forEach((freq) => {
      const osc = audioCtx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq;
      osc.connect(gongGain);
      osc.start();
      osc.stop(audioCtx.currentTime + 6.1);
    });
  }

  // Sound Button interactive toggle
  soundBtn.addEventListener("click", () => {
    if (!audioCtx) {
      initAmbientAudio();
    }
    
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    
    if (!isSoundPlaying) {
      // Unmute/Resume
      ambientGainNode.gain.linearRampToValueAtTime(0.06, audioCtx.currentTime + 0.5);
      soundBtn.classList.remove("muted");
      soundBtn.querySelector(".sound-text").textContent = "Meditation: Playing";
      isSoundPlaying = true;
      // Play a prompt start gong
      playMeditationChime();
    } else {
      // Fade out to prevent clicks
      ambientGainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.5);
      soundBtn.classList.add("muted");
      soundBtn.querySelector(".sound-text").textContent = "Ambient: Muted";
      isSoundPlaying = false;
    }
  });


  // --------------------------------------------------------------------------
  // 3. Immersive Hero Slider System
  // --------------------------------------------------------------------------
  const heroSlides = document.querySelectorAll(".hero-slide");
  const heroDots = document.querySelectorAll(".hero-dot");
  let activeSlide = 0;
  const slideDuration = 6000; // 6s

  function switchHeroTo(index) {
    heroSlides.forEach(slide => slide.classList.remove("active"));
    heroDots.forEach(dot => dot.classList.remove("active"));

    heroSlides[index].classList.add("active");
    heroDots[index].classList.add("active");
    activeSlide = index;
  }

  // Auto trigger
  let sliderInterval = setInterval(() => {
    let nextIndex = (activeSlide + 1) % heroSlides.length;
    switchHeroTo(nextIndex);
  }, slideDuration);

  // Dot Click events
  heroDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      clearInterval(sliderInterval);
      switchHeroTo(index);
      // Restart interval
      sliderInterval = setInterval(() => {
        let nextIndex = (activeSlide + 1) % heroSlides.length;
        switchHeroTo(nextIndex);
      }, slideDuration);
    });
  });


  // --------------------------------------------------------------------------
  // 4. Glassmorphic Sticky Header Logic
  // --------------------------------------------------------------------------
  const mainHeader = document.getElementById("main-header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      mainHeader.classList.add("scrolled");
    } else {
      mainHeader.classList.remove("scrolled");
    }
  });


  // --------------------------------------------------------------------------
  // 5. Mobile Drawer Navigation Sidebar Actions
  // --------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const drawerCloseBtn = document.getElementById("drawer-close-btn");
  const drawerLinks = document.querySelectorAll(".drawer-link");
  const drawerReserveBtn = document.getElementById("drawer-reserve-btn");

  const openDrawer = () => mobileDrawer.classList.add("open");
  const closeDrawer = () => mobileDrawer.classList.remove("open");

  mobileMenuBtn.addEventListener("click", openDrawer);
  drawerCloseBtn.addEventListener("click", closeDrawer);
  drawerLinks.forEach(lnk => lnk.addEventListener("click", closeDrawer));

  drawerReserveBtn.addEventListener("click", () => {
    closeDrawer();
    openReservationModal();
  });


  // --------------------------------------------------------------------------
  // 6. Interactive Custom Retreat Destiny Itinerary Planner
  // --------------------------------------------------------------------------
  // Define custom activities aligned to hostel specs
  const itineraryRegistry = {
    yoga: {
      time: "07:00 AM",
      title: "Silent Garden Shala Yoga",
      desc: "Our highly-rated yoga class matching nature breezes. Slow sun-salutations focused on stretching and breath control, matching the birds in the garden canopy."
    },
    kitchen: {
      time: "11:30 AM",
      title: "Shared Kitchen Organic Shala",
      desc: "Assemble inside the custom open layout shared kitchen. Cook traditional Indian spices and exchange vegan lifestyle guides with fellow international travelers."
    },
    local: {
      time: "03:00 PM",
      title: "Venture Into Sri Aurobindo Ashram",
      desc: "Group shuttle dispatch (10km away) visiting Sri Aurobindo Ashram and Pondicherry terracotta museum. Re-unite with history and silence."
    },
    dining: {
      time: "07:30 PM",
      title: "Bistro Shala Lantern Dinner",
      desc: "Indulge in a romantic candlelit dinner session under glowing hanging lanterns at our restaurant, serving fresh cardamom rice and home-cooked Indian delicacies."
    },
    fireplace: {
      time: "10:00 PM",
      title: "Garden Stone Woodfires",
      desc: "Warm up adjacent to the organic outdoor fireplace. Participate in slow-travel starlight stories, local guitar vibes, and mint-eucalyptus warm teas in a circle."
    }
  };

  const checkBoxes = document.querySelectorAll(".vibe-checkbox");
  const timelineContent = document.getElementById("timeline-flow-contents");
  const shareBtn = document.getElementById("itinerary-share-btn");

  // Format today's date dynamically in a neat luxury layout
  const today = new Date();
  const options = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
  document.getElementById("itinerary-current-date").textContent = today.toLocaleDateString("en-US", options);

  function renderCustomTimeline() {
    timelineContent.innerHTML = "";
    
    // Sort items chronologically by predefined values
    let selectedRegistryKeys = [];
    checkBoxes.forEach(chk => {
      if (chk.checked) {
        selectedRegistryKeys.push(chk.value);
      }
    });

    // Sort order map by hours
    const sequenceOrder = ["yoga", "kitchen", "local", "dining", "fireplace"];
    selectedRegistryKeys.sort((a,b) => sequenceOrder.indexOf(a) - sequenceOrder.indexOf(b));

    if (selectedRegistryKeys.length === 0) {
      timelineContent.innerHTML = `
        <div class="timeline-item" style="animation: none; text-align: center; justify-content: center; padding: 40px 0;">
          <p class="font-sans" style="color: var(--text-secondary); font-size: 0.9rem;">
            No activities selected. Check some vibes on the left to paint your sacred day.
          </p>
        </div>
      `;
      return;
    }

    selectedRegistryKeys.forEach(key => {
      const db = itineraryRegistry[key];
      const timenode = document.createElement("div");
      timenode.className = "timeline-item";
      timenode.innerHTML = `
        <div class="timeline-time font-mono">${db.time}</div>
        <div class="timeline-dot"></div>
        <div class="timeline-body font-sans">
          <h4 class="font-serif">${db.title}</h4>
          <p>${db.desc}</p>
        </div>
      `;
      timelineContent.appendChild(timenode);
    });
  }

  // Attachment events
  checkBoxes.forEach(box => box.addEventListener("change", renderCustomTimeline));
  // Initial draw
  renderCustomTimeline();

  // Share / Copy timetable clipboard action
  shareBtn.addEventListener("click", () => {
    let copyText = `--- MY HOSTELEXP AUROVILLE CUSTOM STAY PLAN ---\nDate: ${today.toLocaleDateString("en-US", options)}\n\n`;
    let count = 0;
    
    checkBoxes.forEach(chk => {
      if (chk.checked) {
        count++;
        const item = itineraryRegistry[chk.value];
        copyText += `[${item.time}] ${item.title}\n - ${item.desc}\n\n`;
      }
    });

    copyText += `Sanctuary: HostelExp, Auroville Road, India.\n` +
                 `Join the Silence. Create Own Retreat.`;

    navigator.clipboard.writeText(copyText).then(() => {
      const defaultText = shareBtn.innerHTML;
      shareBtn.innerHTML = `<span>Itinerary Copied to Phone!</span> <i data-lucide="check-circle-2"></i>`;
      if (window.lucide) window.lucide.createIcons();
      shareBtn.style.backgroundColor = "var(--bg-tertiary)";
      shareBtn.style.color = "var(--gold)";
      shareBtn.style.borderColor = "var(--gold)";
      
      // Flash back
      setTimeout(() => {
        shareBtn.innerHTML = defaultText;
        if (window.lucide) window.lucide.createIcons();
        shareBtn.style.backgroundColor = "var(--gold)";
        shareBtn.style.color = "var(--text-dark)";
        shareBtn.style.borderColor = "var(--gold)";
      }, 3000);
    }).catch(err => {
      alert("Error saving itinerary to clipboards: " + err);
    });
  });


  // --------------------------------------------------------------------------
  // 7. Interactive Gastronomy Restaurant Shala Tap Switcher
  // --------------------------------------------------------------------------
  const menuData = {
    brunch: [
      { name: "Pondicherry French Brioche Toast", price: "₹380", desc: "Whipped organic forest honey butter, baked orchard green apples, and slow caramelized sugarcane dustings." },
      { name: "Crispy Clay-Pot Spiced South Crepes", price: "₹350", desc: "Millet ragi thin pancakes stuffed with hand-crushed coastal potatoes, coconut core sauce, and spicy green lentils." },
      { name: "Cardamom & Almond Milk Organic Bowl", price: "₹290", desc: "Simmered Auroville pearl millets, vanilla pod infusions, and loaded toasted almond, pumpkin seed, and honey shaves." }
    ],
    dinner: [
      { name: "Auroville Sandalwood Charcoal Curry", price: "₹490", desc: "Infused with smokey wild jackfruit slices, traditional heritage gravies, and a platter of highly fragrant native red organic rice." },
      { name: "Bespoke Clay-Oven Roast Paneer Tikka", price: "₹420", desc: "Pristine farmer cheese roasted on natural coals with local eucalyptus mint leaf marinations and local pickled shallots." },
      { name: "Hand-Heated Heritage Roti Hearth Board", price: "₹390", desc: "Three classical hot stone whole grain flatbreads, accompanied with organic spiced black lentils and slow ghee-baked garden garlic." }
    ],
    elixirs: [
      { name: "Rose Shrub & Cardamom Botanical Tea", price: "₹240", desc: "Fresh organic rose petal reductions stirred with hand-pressed cardamoms from regional Aurobindo gardens." },
      { name: "Golden Scented Holy-Basil Milk", price: "₹260", desc: "Creamy warm almond milk slow-stewed with fresh raw turmeric, wild honey, and sacred ginger root cuts." },
      { name: "Lawn Eucalyptus & Spiced Lime Cold Cooler", price: "₹220", desc: "Harvested fresh garden eucalyptus stalks, sparkling citrus splash, coastal mint leaves, and light brown sugarcane syrup." }
    ]
  };

  const menuContainer = document.getElementById("menu-items-pane");
  const tabBtns = document.querySelectorAll(".menu-tab-btn");

  function renderMenu(category) {
    menuContainer.innerHTML = "";
    const items = menuData[category];
    
    items.forEach(itm => {
      const row = document.createElement("div");
      row.className = "menu-item-row";
      row.innerHTML = `
        <div class="recipe-info font-sans">
          <strong class="recipe-title">${itm.name}</strong>
          <span class="recipe-desc">${itm.desc}</span>
        </div>
        <div class="recipe-price font-mono">${itm.price}</div>
      `;
      menuContainer.appendChild(row);
    });
  }

  // Attachment events
  tabBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      tabBtns.forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      const cat = e.target.getAttribute("data-menu-category");
      renderMenu(cat);
    });
  });

  // Initial draw first tab
  renderMenu("brunch");


  // --------------------------------------------------------------------------
  // 8. Live Climate Fluctuations Simulation Widget (Authentic feel)
  // --------------------------------------------------------------------------
  // Periodically change the atmospheric stats slightly to feel dynamic and alive
  setInterval(() => {
    const tempNode = document.querySelector(".vibe-stat:nth-child(1) .value");
    if (tempNode) {
      const currentTemp = 27.5 + (Math.random() * 1.5);
      tempNode.textContent = `${currentTemp.toFixed(1)}°C / ${(currentTemp * 1.8 + 32).toFixed(1)}°F`;
    }
  }, 9000);


  // --------------------------------------------------------------------------
  // 9. Asymmetric Masonry Photo Gallery Lightbox Functionality
  // --------------------------------------------------------------------------
  const masonryItems = document.querySelectorAll(".masonry-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  let galleryArray = [];
  let currentGalleryIndex = 0;

  // Build the list of images
  masonryItems.forEach((itm, index) => {
    const url = itm.getAttribute("data-image-url");
    const caption = itm.querySelector("h4").textContent;
    const cat = itm.querySelector(".category").textContent;
    galleryArray.push({ url, caption: `${cat} — ${caption}` });
    
    itm.addEventListener("click", () => {
      currentGalleryIndex = index;
      openLightbox(index);
    });
  });

  function openLightbox(index) {
    const data = galleryArray[index];
    lightboxImg.src = ""; // Clear src to prevent flicker
    lightboxImg.src = data.url;
    lightboxCaption.textContent = data.caption;
    lightbox.classList.add("active");
  }

  const closeLightbox = () => lightbox.classList.remove("active");

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("lightbox-content")) {
      closeLightbox();
    }
  });

  lightboxNext.addEventListener("click", (e) => {
    e.stopPropagation();
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryArray.length;
    openLightbox(currentGalleryIndex);
  });

  lightboxPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryArray.length) % galleryArray.length;
    openLightbox(currentGalleryIndex);
  });

  // Keyboard controls
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") lightboxNext.click();
    if (e.key === "ArrowLeft") lightboxPrev.click();
  });


  // --------------------------------------------------------------------------
  // 10. Guest Testimonials Carousel Slider Logic
  // --------------------------------------------------------------------------
  const tSlides = document.querySelectorAll(".testimonial-slide");
  const tPrev = document.getElementById("test-prev-btn");
  const tNext = document.getElementById("test-next-btn");
  const dotsGroup = document.getElementById("slider-dots-group");
  let activeTestIndex = 0;

  // Create bullets programmatically
  tSlides.forEach((_, sIdx) => {
    const dot = document.createElement("span");
    dot.className = `slider-dot ${sIdx === 0 ? 'active' : ''}`;
    dot.addEventListener("click", () => showTestimonial(sIdx));
    dotsGroup.appendChild(dot);
  });

  const animDots = document.querySelectorAll(".slider-dot");

  function showTestimonial(index) {
    tSlides.forEach(slide => slide.classList.remove("active"));
    animDots.forEach(dot => dot.classList.remove("active"));
    
    tSlides[index].classList.add("active");
    animDots[index].classList.add("active");
    activeTestIndex = index;
  }

  tNext.addEventListener("click", () => {
    let nextIdx = (activeTestIndex + 1) % tSlides.length;
    showTestimonial(nextIdx);
  });

  tPrev.addEventListener("click", () => {
    let prevIdx = (activeTestIndex - 1 + tSlides.length) % tSlides.length;
    showTestimonial(prevIdx);
  });


  // --------------------------------------------------------------------------
  // 11. Custom Real-Time Booking Estimator Rate Engine & Modal
  // --------------------------------------------------------------------------
  const reserveModal = document.getElementById("reserve-modal");
  const triggerReserveBtn = document.getElementById("trigger-reserve-modal");
  const triggerReserveBtnCta = document.getElementById("trigger-reserve-modal-cta");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const selectRoomBtnList = document.querySelectorAll(".select-room-btn");

  const openReservationModal = () => {
    reserveModal.classList.add("open");
    // Initialize dates defaults
    initDateInputs();
    calculateTotalRates();
  };

  const closeReservationModal = () => reserveModal.classList.remove("open");

  triggerReserveBtn.addEventListener("click", openReservationModal);
  if (triggerReserveBtnCta) {
    triggerReserveBtnCta.addEventListener("click", openReservationModal);
  }
  modalCloseBtn.addEventListener("click", closeReservationModal);
  
  // Close on clicking outer backdrop boundaries
  reserveModal.querySelector(".modal-backdrop").addEventListener("click", closeReservationModal);

  // If "Select Room" button clicked inside accommodation card list
  selectRoomBtnList.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const roomName = btn.getAttribute("data-room-name");
      const roomSelect = document.getElementById("book-room");
      
      // Select appropriate value
      for (let i = 0; i < roomSelect.options.length; i++) {
        if (roomSelect.options[i].getAttribute("data-name") === roomName) {
          roomSelect.selectedIndex = i;
          break;
        }
      }
      
      openReservationModal();
    });
  });

  // Calculate default check-in values - Starts Tomorrow, End +3 Days
  function initDateInputs() {
    const inInput = document.getElementById("book-in");
    const outInput = document.getElementById("book-out");
    
    if (inInput.value && outInput.value) return; // already set

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const end = new Date();
    end.setDate(end.getDate() + 4);

    inInput.value = tomorrow.toISOString().split("T")[0];
    outInput.value = end.toISOString().split("T")[0];
    
    // Set minimal limits
    inInput.min = tomorrow.toISOString().split("T")[0];
    outInput.min = tomorrow.toISOString().split("T")[0];
  }

  // Calculations Logic Engine
  const roomSelect = document.getElementById("book-room");
  const dateIn = document.getElementById("book-in");
  const dateOut = document.getElementById("book-out");
  const guestsSelect = document.getElementById("book-guests");
  const shuttleSelect = document.getElementById("shuttle-opts");

  function calculateTotalRates() {
    const roomRate = parseInt(roomSelect.value) || 0;
    const shuttleRate = parseInt(shuttleSelect.value) || 0;
    
    const inDate = new Date(dateIn.value);
    const outDate = new Date(dateOut.value);
    
    let diffDays = 1;
    if (outDate > inDate) {
      const timeDiff = Math.abs(outDate.getTime() - inDate.getTime());
      diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24));
    }
    
    // Total rooms formula
    const totalRoomCost = roomRate * diffDays;
    const finalGrandTotal = totalRoomCost + shuttleRate;

    // Update screen DOM
    document.getElementById("calc-room-total").textContent = `₹${totalRoomCost.toLocaleString()}`;
    document.getElementById("calc-shuttle-total").textContent = `₹${shuttleRate.toLocaleString()}`;
    document.getElementById("calc-grand-total").textContent = `₹${finalGrandTotal.toLocaleString()}`;
    
    return {
      daysCount: diffDays,
      roomCost: totalRoomCost,
      grandTotal: finalGrandTotal,
      selectedRoomName: roomSelect.options[roomSelect.selectedIndex].getAttribute("data-name")
    };
  }

  // Calc Triggers
  roomSelect.addEventListener("change", calculateTotalRates);
  dateIn.addEventListener("change", calculateTotalRates);
  dateOut.addEventListener("change", calculateTotalRates);
  guestsSelect.addEventListener("change", calculateTotalRates);
  shuttleSelect.addEventListener("change", calculateTotalRates);

  // checkout form submissions action
  const bookingForm = document.getElementById("booking-calculator-form");
  const successScreen = document.getElementById("success-screen");
  const successScreenClose = document.getElementById("success-screen-close");

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dataEstimates = calculateTotalRates();

    // Trigger Gong
    playSuccessGong();

    // Populate Confirmation receipt
    const randomReceiptID = `HX-${Math.floor(1000 + Math.random() * 9000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`;
    document.getElementById("receipt-id").textContent = randomReceiptID;
    document.getElementById("receipt-room").textContent = dataEstimates.selectedRoomName;
    document.getElementById("receipt-days").textContent = `${dataEstimates.daysCount} Night(s)`;
    document.getElementById("receipt-total").textContent = `₹${dataEstimates.grandTotal.toLocaleString()}`;

    // Hide Modal and show beautiful full receipt dashboard
    closeReservationModal();
    successScreen.classList.add("visible");
  });

  successScreenClose.addEventListener("click", () => {
    successScreen.classList.remove("visible");
  });


  // --------------------------------------------------------------------------
  // 12. Footer Newsletter form handles (Validation and active feedback loops)
  // --------------------------------------------------------------------------
  const newsForm = document.getElementById("newsletter-form");
  const newsEmailInput = document.getElementById("news-email-input");

  newsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (newsEmailInput.value) {
      newsForm.classList.add("signed-up");
      // Resonate sound
      playMeditationChime();
    }
  });


  // --------------------------------------------------------------------------
  // 13. High-Performance Intersection Observer for Luxury scroll-reveal
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll(".scroll-reveal");

  const observerOptions = {
    root: null,
    threshold: 0.12, // reveal when 12% is visible
    rootMargin: "0px 0px -40px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        // once revealed, stop observing to conserve mobile CPUs
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

});
