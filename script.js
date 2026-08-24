// script.js - JavaScript for Favorites Page
let currentVideo = null;
let currentAudio = null;

function showImage(imageSrc, title) {
    const popup = document.getElementById('imagePopup');
    const popupImage = document.getElementById('popupImage');
    const imageTitle = document.getElementById('imageTitle');
    
    popupImage.src = imageSrc;
    imageTitle.textContent = title;
    popup.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closePopup() {
    const popup = document.getElementById('imagePopup');
    popup.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function showVideo(videoId) {
    document.querySelectorAll('#movies-category .video-container').forEach(container => {
        container.classList.remove('active');
    });
    
    document.querySelectorAll('#movies-category .favorite-item-with-image').forEach(item => {
        item.classList.remove('active');
    });
    
    const videoContainer = document.getElementById(`video-${videoId}`);
    if (videoContainer) {
        videoContainer.classList.add('active');
        videoContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    event.currentTarget.classList.add('active');
    
    if (currentVideo && currentVideo !== videoId) {
        const prevVideo = document.querySelector(`#video-${currentVideo} video`);
        if (prevVideo) prevVideo.pause();
    }
    
    currentVideo = videoId;
}

function showAudio(audioId) {
    document.querySelectorAll('#music-category .audio-container').forEach(container => {
        container.classList.remove('active');
    });
    
    document.querySelectorAll('#music-category .favorite-item-with-image').forEach(item => {
        item.classList.remove('active');
    });
    
    const audioContainer = document.getElementById(`audio-${audioId}`);
    if (audioContainer) {
        audioContainer.classList.add('active');
        audioContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    event.currentTarget.classList.add('active');
    currentAudio = audioId;
}

function playVideo(videoId) {
    const videoContainer = document.getElementById(videoId);
    if (videoContainer) {
        const video = videoContainer.querySelector('video');
        if (video) {
            document.querySelectorAll('video').forEach(otherVideo => {
                if (otherVideo !== video) otherVideo.pause();
            });
            video.play();
        }
    }
}

function playSpecificAudio(audioId) {
    const audio = document.getElementById(audioId);
    if (audio) {
        document.querySelectorAll('audio').forEach(otherAudio => {
            if (otherAudio !== audio) {
                otherAudio.pause();
                otherAudio.currentTime = 0;
            }
        });
        audio.play().catch(e => console.log("Audio play failed:", e));
    }
}

function pauseSpecificAudio(audioId) {
    const audio = document.getElementById(audioId);
    if (audio) audio.pause();
}

function stopSpecificAudio(audioId) {
    const audio = document.getElementById(audioId);
    if (audio) {
        audio.pause();
        audio.currentTime = 0;
    }
}

function downloadAudio(filename, downloadName) {
    const link = document.createElement('a');
    link.href = `HTML/audio/${filename}`;
    link.download = downloadName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert(`Downloading ${downloadName}. Make sure the file exists in your 'HTML/audio' folder.`);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Close popup when clicking outside
    document.getElementById('imagePopup').addEventListener('click', function(e) {
        if (e.target === this) closePopup();
    });
    
    // Close popup with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') closePopup();
    });
    
    // Add click to category images
    document.querySelectorAll('.category-main-image').forEach(img => {
        if (!img.hasAttribute('onclick')) {
            img.addEventListener('click', function() {
                showImage(this.src, this.alt);
            });
        }
    });
    
    // Auto-pause other videos when one plays
    document.querySelectorAll('video').forEach(video => {
        video.addEventListener('play', function() {
            document.querySelectorAll('video').forEach(otherVideo => {
                if (otherVideo !== video) otherVideo.pause();
            });
        });
    });
    
    // Auto-pause other audio when one plays
    document.querySelectorAll('audio').forEach(audio => {
        audio.addEventListener('play', function() {
            document.querySelectorAll('audio').forEach(otherAudio => {
                if (otherAudio !== audio) otherAudio.pause();
            });
        });
    });
    
    // Update copyright year
    const yearElement = document.querySelector('.footer p');
    if (yearElement && yearElement.textContent.includes('2024')) {
        yearElement.textContent = yearElement.textContent.replace('2024', new Date().getFullYear());
    }
    
    // Animate cards on scroll
    const cards = document.querySelectorAll('.favorite-category');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });
        
        observer.observe(card);
    });
});
// Hobbies Page JavaScript - Photo Gallery
document.addEventListener('DOMContentLoaded', function() {
    // Only run hobbies page code if we're on the hobbies page
    if (document.querySelector('.hobbies-container')) {
        // PHOTO GALLERY IMAGES
        const galleryImages = [
            {
                url: "https://i.pinimg.com/736x/e8/a7/d9/e8a7d9a55e638858aa1d88489637c054.jpg",
                title: "Museum Photography"
            },
            {
                url: "https://i.pinimg.com/736x/d9/03/fc/d903fcb333b0edd0c1b622a3dd9b2630.jpg",
                title: "Cinematic Photography"
            },
            {
                url: "https://i.pinimg.com/736x/62/d4/5a/62d45ade66c0388c2666022aeee6096f.jpg",
                title: "Moody Photography"
            },
            {
                url: "https://i.pinimg.com/736x/55/18/b6/5518b683147c22afd6b22100d80a9843.jpg",
                title: "Street Photography"
            },
            {
                url: "https://i.pinimg.com/736x/ba/eb/80/baeb80adf89e87052bc03487bd1d67d5.jpg",
                title: "Landscape Photography"
            },
            {
                url: "https://i.pinimg.com/736x/18/88/6c/18886c374e40e58b37348e89f6f8294d.jpg",
                title: "Portrait Photography"
            }
        ];
        
        let currentSlide = 0;
        
        window.openGallery = function() {
            const gallery = document.getElementById('photoGallery');
            const sliderMain = document.getElementById('sliderMain');
            const thumbnailsContainer = document.getElementById('sliderThumbnails');
            
            sliderMain.innerHTML = '';
            thumbnailsContainer.innerHTML = '';
            
            galleryImages.forEach((image, index) => {
                const slideImg = document.createElement('img');
                slideImg.src = image.url;
                slideImg.alt = image.title;
                slideImg.className = 'slider-image';
                if (index === 0) slideImg.classList.add('active');
                sliderMain.appendChild(slideImg);
                
                const thumbnail = document.createElement('img');
                thumbnail.src = image.url;
                thumbnail.alt = image.title;
                thumbnail.className = 'thumbnail';
                if (index === 0) thumbnail.classList.add('active');
                thumbnail.onclick = () => goToSlide(index);
                thumbnailsContainer.appendChild(thumbnail);
            });
            
            updateGalleryUI();
            gallery.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        };
        
        window.closeGallery = function() {
            document.getElementById('photoGallery').style.display = 'none';
            document.body.style.overflow = 'auto';
        };
        
        window.goToSlide = function(index) {
            currentSlide = index;
            updateGalleryUI();
        };
        
        window.nextSlide = function() {
            currentSlide = (currentSlide + 1) % galleryImages.length;
            updateGalleryUI();
        };
        
        window.prevSlide = function() {
            currentSlide = (currentSlide - 1 + galleryImages.length) % galleryImages.length;
            updateGalleryUI();
        };
        
        function updateGalleryUI() {
            const slides = document.querySelectorAll('.slider-image');
            slides.forEach((slide, index) => {
                slide.classList.remove('active');
                if (index === currentSlide) slide.classList.add('active');
            });
            
            const thumbnails = document.querySelectorAll('.thumbnail');
            thumbnails.forEach((thumb, index) => {
                thumb.classList.remove('active');
                if (index === currentSlide) thumb.classList.add('active');
            });
            
            document.getElementById('currentSlide').textContent = currentSlide + 1;
            document.getElementById('totalSlides').textContent = galleryImages.length;
            document.getElementById('slideTitle').textContent = galleryImages[currentSlide].title;
        }
        
        document.addEventListener('keydown', function(e) {
            const gallery = document.getElementById('photoGallery');
            if (gallery.style.display === 'flex') {
                if (e.key === 'Escape') closeGallery();
                else if (e.key === 'ArrowRight') nextSlide();
                else if (e.key === 'ArrowLeft') prevSlide();
            }
        });
        
        document.getElementById('photoGallery').addEventListener('click', function(e) {
            if (e.target === this) closeGallery();
        });
        
        // Update copyright year for hobbies page
        const yearElement = document.querySelector('.footer p');
        if (yearElement && yearElement.textContent.includes('2024')) {
            yearElement.textContent = yearElement.textContent.replace('2024', new Date().getFullYear());
        }
        
        const cards = document.querySelectorAll('.hobby-card');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.1 });
            
            observer.observe(card);
        });
    }
});
// Slider functionality for hobbies page
let currentSlide = 0;
const totalSlides = 2; // We have 2 slides (2 pictures)

// Open gallery
function openGallery() {
    const gallery = document.getElementById('photoGallery');
    gallery.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
    // Reset to first slide
    goToSlide(0);
}

// Close gallery
function closeGallery() {
    const gallery = document.getElementById('photoGallery');
    gallery.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Go to specific slide
function goToSlide(slideIndex) {
    const slides = document.querySelectorAll('.slider-slide');
    const dots = document.querySelectorAll('.dot');
    const currentSlideElement = document.getElementById('currentSlide');
    const sliderWrapper = document.querySelector('.slider-wrapper');
    
    // Remove active class from all slides and dots
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Add active class to current slide and dot
    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
    
    // Update slide position
    sliderWrapper.style.transform = `translateX(-${slideIndex * 50}%)`;
    
    // Update counter
    currentSlide = slideIndex;
    currentSlideElement.textContent = slideIndex + 1;
}

// Next slide
function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    goToSlide(currentSlide);
}

// Previous slide
function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    goToSlide(currentSlide);
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    const gallery = document.getElementById('photoGallery');
    if (gallery.style.display === 'flex') {
        if (e.key === 'ArrowRight') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'Escape') {
            closeGallery();
        }
    }
});

// Close gallery when clicking outside
document.getElementById('photoGallery').addEventListener('click', function(e) {
    if (e.target === this) {
        closeGallery();
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Set up the total slides counter
    document.getElementById('totalSlides').textContent = totalSlides;
    
    // Add current year to copyright
    const yearElements = document.querySelectorAll('.footer p');
    yearElements.forEach(element => {
        if (element.textContent.includes('2024')) {
            const currentYear = new Date().getFullYear();
            element.textContent = element.textContent.replace('2024', currentYear);
        }
    });
    
    // Add hover effect to hobby cards
    const hobbyCards = document.querySelectorAll('.hobby-card');
    hobbyCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Feedback Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Only run feedback page code if we're on the feedback page
    if (document.getElementById('feedbackForm')) {
        const messageTextarea = document.getElementById('message');
        const charCount = document.getElementById('charCount');
        
        messageTextarea.addEventListener('input', function() {
            charCount.textContent = this.value.length;
        });
        
        const feedbackForm = document.getElementById('feedbackForm');
        const thankYouMessage = document.getElementById('thankYouMessage');
        
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (!name || !email || !message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            feedbackForm.style.display = 'none';
            thankYouMessage.style.display = 'block';
            
            console.log('Feedback submitted:');
            console.log('Name:', name);
            console.log('Email:', email);
            console.log('Category:', document.getElementById('category').value);
            console.log('Message:', message);
            console.log('Newsletter opt-in:', document.getElementById('newsletter').checked);
            
            setTimeout(function() {
                feedbackForm.reset();
                feedbackForm.style.display = 'block';
                thankYouMessage.style.display = 'none';
                charCount.textContent = '0';
            }, 10000);
        });
        
        // Update copyright year for feedback page
        const yearElement = document.querySelector('.footer p');
        if (yearElement && yearElement.textContent.includes('2024')) {
            yearElement.textContent = yearElement.textContent.replace('2024', new Date().getFullYear());
        }
        
        // Animate cards on feedback page
        const cards = document.querySelectorAll('.section-card, .connect-card');
        cards.forEach(card => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }
                });
            }, { threshold: 0.1 });
            
            observer.observe(card);
        });
    }
});