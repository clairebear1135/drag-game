$(function () {
  $("#sparkly-unicorn-pic").draggable({
    containment: "window",
    scroll: false,
    drag: function () {
      calculateWow();
      emitSparkles(2);
      playRandomFart();
    },
    stop: function () {
      calculateWow();
    }
  });

  function calculateWow() {
    var pos = $("#sparkly-unicorn-pic").position();
    var score = Math.floor(pos.top + pos.left);

    $("#score-display").text(score);

    var percent = Math.min((score / 1000) * 100, 100);
    $("#score-progress").css("width", percent + "%");

    // Reset status styles each time
    $("#status-message").removeClass("rotten-egg-flash");

    if (score < 0) {
      $("#status-message").text("Sparkly Unicorn is confused... NO FARTS MEANS NO POWER");
    } else if (score < 300) {
      $("#status-message").text("Sparkly Unicorn is warming up...");
    } else if (score < 600) {
      $("#status-message").text("Wow! Sparkly Unicorn is gaining power!");
    } else if (score < 900) {
      $("#status-message").text("Much buildup. Amazing farts. Wow.");
    } else {
      // Rotten Egg Mode!
      $("#status-message")
        .text("ROTTEN EGG, ACTIVATED! 🥚🤮")
        .addClass("rotten-egg-flash");

      // Play special sound
      const rottenEgg = document.getElementById("rottenEggSound");
      rottenEgg.currentTime = 0;
      rottenEgg.play();

      // Shake unicorn
      $("#sparkly-unicorn-pic").addClass("shake");

      // Burst of sparkles
      emitSparkles(20);

      // Remove shake after 1 second
      setTimeout(() => {
        $("#sparkly-unicorn-pic").removeClass("shake");
      }, 1000);
    }
  }

  function playRandomFart() {
    const fartSounds = [
      document.getElementById("fart1"),
      document.getElementById("fart2"),
      document.getElementById("fart3")
    ];
    const randomIndex = Math.floor(Math.random() * fartSounds.length);
    const fart = fartSounds[randomIndex];
    fart.currentTime = 0;
    fart.play();
  }

  // Placeholder for sparkles function
  function emitSparkles(count) {
    // Your sparkle logic here
  }
});