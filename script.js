
document.addEventListener('DOMContentLoaded', function() {

    
    var options = {
        // These are the strings that will be typed
        strings: [
            "Student at Maasai Mara University",
            "A future educator.",
            "A passionate learner.",
            "Dancer and music lover."
        ],
        typeSpeed: 50,  // Speed of typing
        backSpeed: 25,  // Speed of deleting
        backDelay: 2000, // Pause before deleting
        startDelay: 500, // Pause before starting
        loop: true,     // Loop the animation
        showCursor: true,
        cursorChar: '|',
    };

  
    var typed = new Typed('#typing-effect', options);
});