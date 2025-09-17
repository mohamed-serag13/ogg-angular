// // Sidebar functionality
// document.addEventListener('DOMContentLoaded', function() {
//     const menuToggle = document.getElementById('menu-toggle');
//     const sidebar = document.getElementById('sidebar');
//     const sidebarOverlay = document.getElementById('sidebar-overlay');
//     const sidebarClose = document.getElementById('sidebar-close');

//     // Open sidebar
//     menuToggle.addEventListener('click', function() {
//         sidebar.classList.add('active');
//         sidebarOverlay.classList.add('active');
//     });

//     // Close sidebar when clicking close button
//     sidebarClose.addEventListener('click', function() {
//         closeSidebar();
//     });

//     // Close sidebar when clicking overlay
//     sidebarOverlay.addEventListener('click', function() {
//         closeSidebar();
//     });

//     // Function to close sidebar
//     function closeSidebar() {
//         sidebar.classList.remove('active');
//         sidebarOverlay.classList.remove('active');
//         document.body.style.overflow = ''; // Restore scrolling
//     }

//     // Close sidebar when pressing Escape key
//     document.addEventListener('keydown', function(e) {
//         if (e.key === 'Escape' && sidebar.classList.contains('active')) {
//             closeSidebar();
//         }
//     });

//     // Shops Tabs Functionality
//     const shopsTabButtons = document.querySelectorAll('.shops-tab-btn');
    
//     shopsTabButtons.forEach(function(tab) {
//         tab.addEventListener('click', function(e) {
//             e.preventDefault();
            
//             // Remove active class from all shops tabs
//             shopsTabButtons.forEach(function(btn) {
//                 btn.classList.remove('active');
//             });
            
//             // Add active class to clicked tab
//             this.classList.add('active');
            
//             // Get the tab type
//             const tabType = this.getAttribute('data-tab');
            
//             // You can add filtering logic here based on the selected tab
//             console.log('Selected shops tab:', tabType);
            
//             // Future: Filter content based on shops or services
//             if (tabType === 'shops') {
//                 // Show only shops content
//                 console.log('Showing shops');
//             } else if (tabType === 'services') {
//                 // Show only services content
//                 console.log('Showing services');
//             }
//         });
//     });

//     // Unified Language Selector Logic (Navbar & Sidebar)
//     function setupLangSelector(triggerId, dropdownId, flagId, langId, arrowId) {
//         const trigger = document.getElementById(triggerId);
//         const dropdown = document.getElementById(dropdownId);
//         const arrow = document.getElementById(arrowId);
//         const flag = document.getElementById(flagId);
//         const lang = document.getElementById(langId);
//         const options = dropdown.querySelectorAll('.language-option-mobile');

//         trigger.onclick = (e) => {
//             e.stopPropagation();
//             dropdown.classList.toggle('active');
//             arrow.classList.toggle('rotate');
//         };
//         document.addEventListener('click', (e) => {
//             if (!e.target.closest(`#${dropdownId}`) && !e.target.closest(`#${triggerId}`)) {
//                 dropdown.classList.remove('active');
//                 arrow.classList.remove('rotate');
//             }
//         });
//         options.forEach(option => {
//             option.onclick = (e) => {
//                 e.stopPropagation();
//                 options.forEach(opt => {
//                     opt.classList.remove('active');
//                     const check = opt.querySelector('.fa-check');
//                     if (check) check.remove();
//                 });
//                 option.classList.add('active');
//                 option.innerHTML += '<i class="fas fa-check" style="margin-left: auto; color: white;"></i>';
//                 const selectedFlag = option.querySelector('img').src;
//                 const selectedText = option.querySelector('span').textContent;
//                 flag.src = selectedFlag;
//                 lang.textContent = selectedText;
//                 // Sync both selectors
//                 syncLangSelectors(selectedFlag, selectedText, option.dataset.lang);
//                 dropdown.classList.remove('active');
//                 arrow.classList.remove('rotate');
//             };
//         });
//     }

//     function syncLangSelectors(flagSrc, text, langCode) {
//         // Sidebar
//         if (document.getElementById('selected-flag')) {
//             document.getElementById('selected-flag').src = flagSrc;
//             document.getElementById('selected-lang').textContent = text;
//             // Set active
//             document.querySelectorAll('#lang-dropdown .language-option-mobile').forEach(opt => {
//                 opt.classList.toggle('active', opt.dataset.lang === langCode);
//                 const check = opt.querySelector('.fa-check');
//                 if (check) check.remove();
//             });
//             const activeSidebar = document.querySelector(`#lang-dropdown .language-option-mobile[data-lang="${langCode}"]`);
//             if (activeSidebar && !activeSidebar.querySelector('.fa-check')) {
//                 activeSidebar.innerHTML += '<i class="fas fa-check" style="margin-left: auto; color: white;"></i>';
//             }
//         }
//         // Navbar
//         if (document.getElementById('navbar-selected-flag')) {
//             document.getElementById('navbar-selected-flag').src = flagSrc;
//             document.getElementById('navbar-selected-lang').textContent = text;
//             document.querySelectorAll('#navbar-lang-dropdown .language-option-mobile').forEach(opt => {
//                 opt.classList.toggle('active', opt.dataset.lang === langCode);
//                 const check = opt.querySelector('.fa-check');
//                 if (check) check.remove();
//             });
//             const activeNav = document.querySelector(`#navbar-lang-dropdown .language-option-mobile[data-lang="${langCode}"]`);
//             if (activeNav && !activeNav.querySelector('.fa-check')) {
//                 activeNav.innerHTML += '<i class="fas fa-check" style="margin-left: auto; color: white;"></i>';
//             }
//         }
//     }

//     setupLangSelector('lang-trigger', 'lang-dropdown', 'selected-flag', 'selected-lang', 'arrow');
//     setupLangSelector('navbar-lang-trigger', 'navbar-lang-dropdown', 'navbar-selected-flag', 'navbar-selected-lang', 'navbar-arrow');
// });



// // About-City Page
//         const newswiper = new Swiper('#amenities-slider', {
//         slidesPerView: 1,
//         spaceBetween: 30,
//         loop: false,
//         navigation: {
//             nextEl: '.amenities-next',
//             prevEl: '.amenities-prev',
//         },
//         on: {
//             init: function () {
//                 this.navigation.prevEl.classList.add('swiper-button-disabled');
//             },
//             slideChange: function () {
//                 // Remove disabled class from both buttons
//                 this.navigation.prevEl.classList.remove('swiper-button-disabled');
//                 this.navigation.nextEl.classList.remove('swiper-button-disabled');
                
//                 // Disable prev button on first slide
//                 if (this.isBeginning) {
//                     this.navigation.prevEl.classList.add('swiper-button-disabled');
//                 }
                
//                 // Disable next button on last slide
//                 if (this.isEnd) {
//                     this.navigation.nextEl.classList.add('swiper-button-disabled');
//                 }
//             }
//         },
//         breakpoints: {
//             640: {
//                 slidesPerView: 2,
//             },
//             768: {
//                 slidesPerView: 3,
//             },
//             1024: {
//                 slidesPerView: 4,
//             },
//         },
//     });  

//     // Real Estate Tabs Functionality (Sale/Rent)
//     const realEstateTabButtons = document.querySelectorAll('.real-estate-tab');
    
//     realEstateTabButtons.forEach(function(tab) {
//         tab.addEventListener('click', function(e) {
//             e.preventDefault();
            
//             // Remove active class from all real estate tabs
//             realEstateTabButtons.forEach(function(btn) {
//                 btn.classList.remove('active');
//             });
            
//             // Add active class to clicked tab
//             this.classList.add('active');
            
//             // Get the tab type
//             const tabType = this.getAttribute('data-tab');
            
//             // You can add filtering logic here based on the selected tab
//             console.log('Selected real estate tab:', tabType);
            
//             // Update search placeholder and content based on selected tab
//             const searchInput = document.querySelector('.search-input');
//             if (searchInput) {
//                 if (tabType === 'for-sale') {
//                     searchInput.placeholder = 'ابحث عن عقار للبيع';
//                     // Here you could filter properties to show only for sale
//                 } else if (tabType === 'for-rent') {
//                     searchInput.placeholder = 'ابحث عن عقار للإيجار';
//                     // Here you could filter properties to show only for rent
//                 }
//             }

//             // Update the section title
//             const sectionTitle = document.querySelector('.text-for-sale .text-color');
//             if (sectionTitle) {
//                 if (tabType === 'for-sale') {
//                     sectionTitle.textContent = 'عقارات للبيع';
//                 } else if (tabType === 'for-rent') {
//                     sectionTitle.textContent = 'عقارات للإيجار';
//                 }
//             }
//         });
//     });

//     // Filter Tabs Functionality (Apply/Clear)
//     const filterTabButtons = document.querySelectorAll('.filter-tab');
    
//     filterTabButtons.forEach(function(tab) {
//         tab.addEventListener('click', function(e) {
//             e.preventDefault();
            
//             // Remove active class from all filter tabs
//             filterTabButtons.forEach(function(btn) {
//                 btn.classList.remove('active');
//             });
            
//             // Add active class to clicked tab
//             this.classList.add('active');
            
//             // Get the action type
//             const actionType = this.getAttribute('data-action');
            
//             console.log('Selected filter action:', actionType);
            
//             if (actionType === 'apply') {
//                 // Apply filter logic here
//                 console.log('Applying filters...');
                
//                 // You can collect all filter values and apply them
//                 const propertyType = getSelectedCheckboxes('.property-options input[type="checkbox"]:checked');
//                 const priceFrom = document.querySelector('.from-to input[type="number"]').value;
//                 const priceTo = document.querySelectorAll('.from-to input[type="number"]')[1].value;
//                 const areaFrom = document.querySelectorAll('.from-to input[type="number"]')[2].value;
//                 const areaTo = document.querySelectorAll('.from-to input[type="number"]')[3].value;
//                 const rooms = document.querySelectorAll('.from-to input[type="number"]')[4].value;
//                 const bathrooms = document.querySelectorAll('.from-to input[type="number"]')[5].value;
                
//                 console.log('Filters:', {
//                     propertyType,
//                     priceRange: { from: priceFrom, to: priceTo },
//                     areaRange: { from: areaFrom, to: areaTo },
//                     rooms,
//                     bathrooms
//                 });
                
//                 // Here you would implement the actual filtering logic
                
//             } else if (actionType === 'clear') {
//                 // Clear all filters
//                 console.log('Clearing filters...');
                
//                 // Reset all form inputs
//                 const checkboxes = document.querySelectorAll('.property-options input[type="checkbox"]');
//                 checkboxes.forEach(checkbox => checkbox.checked = false);
                
//                 const numberInputs = document.querySelectorAll('.from-to input[type="number"]');
//                 numberInputs.forEach(input => input.value = '');
                
//                 // Reset search input
//                 const searchInput = document.querySelector('.search-input');
//                 if (searchInput) {
//                     searchInput.value = '';
//                 }
                
//                 // You would also reset the displayed properties here
//             }
//         });
//     });

//     // Helper function to get selected checkbox values
//     function getSelectedCheckboxes(selector) {
//         const checkboxes = document.querySelectorAll(selector);
//         const values = [];
//         checkboxes.forEach(checkbox => {
//             values.push(checkbox.value);
//         });
//         return values;
//     }


//     // Client Swiper
//     const clientswiper = new Swiper('#client-swiper', {
//         slidesPerView: 1,
//     spaceBetween: 30,
//     loop: true,
//     freemode: true,
//     speed: 4000,
//     autoplay: {
//       delay: 0,
//       disableOnInteraction: false,
//       TransitionEvent: true,
//       pauseOnMouseEnter: true
//     },
// breakpoints: {
//     640: {
//         slidesPerView: 2,
//     },
//     1024: {
//         slidesPerView: 3,
//     },
//     1280: {
//         slidesPerView: 4,
//     }
// }
// });

//     // Client 2 Swiper
//     const shopClientswiper = new Swiper('#shop-client-swiper', {
//         slidesPerView: 1,
//     spaceBetween: 30,
//     loop: true,
//     freemode: true,
//     speed: 4000,
//     autoplay: {
//       delay: 0,
//       disableOnInteraction: false,
//       TransitionEvent: true,
//       pauseOnMouseEnter: true
//     },
// breakpoints: {
//     640: {
//         slidesPerView: 2,
//     },
//     1024: {
//         slidesPerView: 3,
//     },
//     1280: {
//         slidesPerView: 4,
//     }
// }
// });

//  // Companies Client Swiper
//     const CompaniesClientswiper = new Swiper('#companies-client-swiper', {
//         slidesPerView: 1,
//     spaceBetween: 30,
//     loop: true,
//     freemode: true,
//     speed: 4000,
//     autoplay: {
//       delay: 0,
//       disableOnInteraction: false,
//       TransitionEvent: true,
//       pauseOnMouseEnter: true
//     },
// breakpoints: {
//     640: {
//         slidesPerView: 2,
//     },
//     1024: {
//         slidesPerView: 3,
//     },
//     1280: {
//         slidesPerView: 4,
//     }
// }
// });

// // Services Swiper
// const servicesswiper = new Swiper('#similar-services-swiper', {
//     slidesPerView: 1,
//     spaceBetween: 30,
//     loop: true,
//     navigation: {
//                 nextEl: '.swiper-button-next',
//                 prevEl: '.swiper-button-prev',
//             },
//             breakpoints: {
//                 640: {
//                     slidesPerView: 1,
//                 },
//                 768: {
//                     slidesPerView: 2,
//                 },
//                 1024: {
//                     slidesPerView: 3,
//                 },
//             },
//         });


// // Clinics

// Toggle medical specialization section based on private clinic checkbox
// const privateClinicCheckbox = document.getElementById('private-clinic');
// if (privateClinicCheckbox) {
//     privateClinicCheckbox.addEventListener('change', function () {
//         const medicalSpecialization = document.getElementById('medical-specialization');
//         if (medicalSpecialization) {
//             if (this.checked) {
//                 medicalSpecialization.classList.remove('hidden');
//             } else {
//                 medicalSpecialization.classList.add('hidden');
//                 // Uncheck all specialization checkboxes when hiding
//                 const specializationCheckboxes = medicalSpecialization.querySelectorAll('input[type="checkbox"]');
//                 specializationCheckboxes.forEach(checkbox => {
//                     checkbox.checked = false;
//                 });
//             }
//         }
//     });
// }

// 


// // ----------------------------------------------------------------------------------

//         const langOptions = document.querySelectorAll(".language-option-mobile");

//     // AOS.init();

//     // // You can also pass an optional settings object
//     // // below listed default settings
//     // AOS.init({
//     //     // Global settings:
//     //     disable: false, // accepts following values: 'phone', 'tablet', 'mobile', boolean, expression or function
//     //     startEvent: "DOMContentLoaded", // name of the event dispatched on the document, that AOS should initialize on
//     //     initClassName: "aos-init", // class applied after initialization
//     //     animatedClassName: "aos-animate", // class applied on animation
//     //     useClassNames: false, // if true, will add content of `data-aos` as classes on scroll
//     //     disableMutationObserver: false, // disables automatic mutations' detections (advanced)
//     //     debounceDelay: 50, // the delay on debounce used while resizing window (advanced)
//     //     throttleDelay: 99, // the delay on throttle used while scrolling the page (advanced)

//     //     // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
//     //     offset: 120, // offset (in px) from the original trigger point
//     //     delay: 300, // values from 0 to 3000, with step 50ms
//     //     duration: 1000, // values from 0 to 3000, with step 50ms
//     //     easing: "ease-in-out", // default easing for AOS animations
//     //     once: true, // whether animation should happen only once - while scrolling down
//     //     mirror: false, // whether elements should animate out while scrolling past them
//     //     anchorPlacement: "top-bottom", // defines which position of the element regarding to window should trigger the animation
//     // });

// Sidebar functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize AOS Animation
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            once: true,
            offset: 100
        });
    }

    // Initialize Fancybox
    if (typeof Fancybox !== 'undefined') {
        Fancybox.bind("[data-fancybox]", {
            // Options
        });
    }
    
    const menuToggle = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const sidebarClose = document.getElementById('sidebar-close');

    // Open sidebar
    if (menuToggle && sidebar && sidebarOverlay) {
        menuToggle.addEventListener('click', function() {
            sidebar.classList.add('active');
            sidebarOverlay.classList.add('active');
        });
    }

    // Close sidebar when clicking close button
    if (sidebarClose) {
        sidebarClose.addEventListener('click', function() {
            closeSidebar();
        });
    }

    // Close sidebar when clicking overlay
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', function() {
            closeSidebar();
        });
    }

    // Function to close sidebar
    function closeSidebar() {
        if (sidebar && sidebarOverlay) {
            sidebar.classList.remove('active');
            sidebarOverlay.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        }
    }

    // Close sidebar when pressing Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sidebar && sidebar.classList.contains('active')) {
            closeSidebar();
        }
    });

    // Shops Tabs Functionality
    const shopsTabButtons = document.querySelectorAll('.shops-tab-btn');
    
    shopsTabButtons.forEach(function(tab) {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all shops tabs
            shopsTabButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Show/hide content based on tab
            const targetContent = this.getAttribute('data-target');
            
            // Hide all content sections
            const allContents = document.querySelectorAll('.shops-content');
            allContents.forEach(function(content) {
                content.classList.add('hidden');
            });
            
            // Show target content
            const targetElement = document.getElementById(targetContent);
            if (targetElement) {
                targetElement.classList.remove('hidden');
            }
        });
    });

    // Language Selector Functions
    function setupLangSelector(triggerId, dropdownId, flagId, langId, arrowId) {
        const trigger = document.getElementById(triggerId);
        const dropdown = document.getElementById(dropdownId);
        const selectedFlag = document.getElementById(flagId);
        const selectedLang = document.getElementById(langId);
        const arrow = document.getElementById(arrowId);

        if (!trigger || !dropdown) return;

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('show');
            if (arrow) arrow.classList.toggle('rotate');
        });

        dropdown.addEventListener('click', (e) => {
            e.stopPropagation();
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!trigger.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.classList.remove('show');
                if (arrow) arrow.classList.remove('rotate');
            }
        });

        // Handle language selection
        const options = dropdown.querySelectorAll('.language-option-mobile');
        options.forEach(option => {
            option.addEventListener('click', () => {
                const lang = option.dataset.lang;
                const flagSrc = option.querySelector('.flag').src;
                const langText = option.querySelector('span').textContent;

                // Update selected display
                if (selectedFlag) selectedFlag.src = flagSrc;
                if (selectedLang) selectedLang.textContent = langText;

                // Update active state
                options.forEach(opt => opt.classList.remove('active'));
                option.classList.add('active');

                // Close dropdown
                dropdown.classList.remove('show');
                if (arrow) arrow.classList.remove('rotate');
            });
        });
    }

    // Initialize language selectors
    setupLangSelector('lang-trigger', 'lang-dropdown', 'selected-flag', 'selected-lang', 'arrow');
    setupLangSelector('navbar-lang-trigger', 'navbar-lang-dropdown', 'navbar-selected-flag', 'navbar-selected-lang', 'navbar-arrow');

    // Services Tabs Functionality
    const servicesTabButtons = document.querySelectorAll('.services-tab-btn');
    
    servicesTabButtons.forEach(function(tab) {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all services tabs
            servicesTabButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Show/hide content based on tab
            const targetContent = this.getAttribute('data-target');
            
            // Hide all content sections
            const allContents = document.querySelectorAll('.services-content');
            allContents.forEach(function(content) {
                content.classList.add('hidden');
            });
            
            // Show target content
            const targetElement = document.getElementById(targetContent);
            if (targetElement) {
                targetElement.classList.remove('hidden');
            }
        });
    });

    // Companies Tabs Functionality
    const companiesTabButtons = document.querySelectorAll('.companies-tab-btn');
    
    companiesTabButtons.forEach(function(tab) {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all companies tabs
            companiesTabButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Show/hide content based on tab
            const targetContent = this.getAttribute('data-target');
            
            // Hide all content sections
            const allContents = document.querySelectorAll('.companies-content');
            allContents.forEach(function(content) {
                content.classList.add('hidden');
            });
            
            // Show target content
            const targetElement = document.getElementById(targetContent);
            if (targetElement) {
                targetElement.classList.remove('hidden');
            }
        });
    });

    // Private Clinic Filter (if exists)
    const privateClinicCheckbox = document.getElementById('private-clinic-filter');
    if (privateClinicCheckbox) {
        privateClinicCheckbox.addEventListener('change', function () {
            const serviceCards = document.querySelectorAll('.service-card');
            
            serviceCards.forEach(function (card) {
                if (this.checked) {
                    // Show only private clinic services
                    if (card.dataset.type === 'private-clinic') {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                } else {
                    // Show all services
                    card.style.display = 'block';
                }
            });
        });
    }
});

// Navbar  Sidebar functionality
    //  Unified Language Selector Logic (Navbar & Sidebar)
    function setupLangSelector(triggerId, dropdownId, flagId, langId, arrowId) {
        const trigger = document.getElementById(triggerId);
        const dropdown = document.getElementById(dropdownId);
        const arrow = document.getElementById(arrowId);
        const flag = document.getElementById(flagId);
        const lang = document.getElementById(langId);
        const options = dropdown.querySelectorAll('.language-option-mobile');

        trigger.onclick = (e) => {
            e.stopPropagation();
            dropdown.classList.toggle('active');
            arrow.classList.toggle('rotate');
        };
        document.addEventListener('click', (e) => {
            if (!e.target.closest(`#${dropdownId}`) && !e.target.closest(`#${triggerId}`)) {
                dropdown.classList.remove('active');
                arrow.classList.remove('rotate');
            }
        });
        options.forEach(option => {
            option.onclick = (e) => {
                e.stopPropagation();
                options.forEach(opt => {
                    opt.classList.remove('active');
                    const check = opt.querySelector('.fa-check');
                    if (check) check.remove();
                });
                option.classList.add('active');
                option.innerHTML += '<i class="fas fa-check" style="margin-left: auto; color: white;"></i>';
                const selectedFlag = option.querySelector('img').src;
                const selectedText = option.querySelector('span').textContent;
                flag.src = selectedFlag;
                lang.textContent = selectedText;
                // Sync both selectors
                syncLangSelectors(selectedFlag, selectedText, option.dataset.lang);
                dropdown.classList.remove('active');
                arrow.classList.remove('rotate');
            };
        });
    }

    function syncLangSelectors(flagSrc, text, langCode) {
        // Sidebar
        if (document.getElementById('selected-flag')) {
            document.getElementById('selected-flag').src = flagSrc;
            document.getElementById('selected-lang').textContent = text;
            // Set active
            document.querySelectorAll('#lang-dropdown .language-option-mobile').forEach(opt => {
                opt.classList.toggle('active', opt.dataset.lang === langCode);
                const check = opt.querySelector('.fa-check');
                if (check) check.remove();
            });
            const activeSidebar = document.querySelector(`#lang-dropdown .language-option-mobile[data-lang="${langCode}"]`);
            if (activeSidebar && !activeSidebar.querySelector('.fa-check')) {
                activeSidebar.innerHTML += '<i class="fas fa-check" style="margin-left: auto; color: white;"></i>';
            }
        }
        // Navbar
        if (document.getElementById('navbar-selected-flag')) {
            document.getElementById('navbar-selected-flag').src = flagSrc;
            document.getElementById('navbar-selected-lang').textContent = text;
            document.querySelectorAll('#navbar-lang-dropdown .language-option-mobile').forEach(opt => {
                opt.classList.toggle('active', opt.dataset.lang === langCode);
                const check = opt.querySelector('.fa-check');
                if (check) check.remove();
            });
            const activeNav = document.querySelector(`#navbar-lang-dropdown .language-option-mobile[data-lang="${langCode}"]`);
            if (activeNav && !activeNav.querySelector('.fa-check')) {
                activeNav.innerHTML += '<i class="fas fa-check" style="margin-left: auto; color: white;"></i>';
            }
        }
    }

    setupLangSelector('lang-trigger', 'lang-dropdown', 'selected-flag', 'selected-lang', 'arrow');
    setupLangSelector('navbar-lang-trigger', 'navbar-lang-dropdown', 'navbar-selected-flag', 'navbar-selected-lang', 'navbar-arrow');
// });

        // Move to Next Input Field in Verification Code
        function moveToNext(current, nextFieldId) {
            if (current.value.length >= current.maxLength) {
                if (nextFieldId) {
                    document.getElementById(nextFieldId).focus();
                }
            }
        }

        function moveToPrev(event, current, prevFieldId) {
            if (event.key === 'Backspace' && current.value.length === 0) {
                if (prevFieldId) {
                    document.getElementById(prevFieldId).focus();
                }
            }
        }

        
        //  Companies Description page
    const similarCompaniesSwiper = new Swiper('#similar-companies-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            640: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        },
    });

    // Eye Icon Toggle For Password Fields
    function togglePassword(inputId) {
            const input = document.getElementById(inputId);
            const eyeIcon = document.getElementById('eye-' + inputId);

            if (input.type === 'password') {
                input.type = 'text';
                eyeIcon.style.opacity = '0.5';
            } else {
                input.type = 'password';
                eyeIcon.style.opacity = '1';
            }
        }