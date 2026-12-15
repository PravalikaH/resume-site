$(document).ready(function () {
  // 1. Dynamic Footer Year
  $("#year").text(new Date().getFullYear());

  // 2. Scroll Progress Indicator & Back-to-Top Button
  $(window).scroll(function () {
    var scrollTop = $(this).scrollTop();
    var docHeight = $(document).height() - $(window).height();
    var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    $("#scrollProgress").css("width", progress + "%");

    if (scrollTop > 220) {
      $("#backToTop").fadeIn(200);
    } else {
      $("#backToTop").fadeOut(200);
    }
  });

  $("#backToTop").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 350);
  });

  // 3. Persistent Dark / Light Theme Toggle
  function applyTheme(theme) {
    if (theme === "dark") {
      $("body").addClass("dark-mode");
      $("#themeToggle").text("☀️ Light");
    } else {
      $("body").removeClass("dark-mode");
      $("#themeToggle").text("🌙 Dark");
    }
  }

  applyTheme(localStorage.getItem("siteTheme") || "light");

  $("#themeToggle").click(function () {
    var nextTheme = $("body").hasClass("dark-mode") ? "light" : "dark";
    localStorage.setItem("siteTheme", nextTheme);
    applyTheme(nextTheme);
  });

  // 4. Time-based Greeting & Typing Role Effect (Home Page)
  var h = new Date().getHours();
  var msg = h < 12 ? "Good Morning!" : h < 17 ? "Good Afternoon!" : "Good Evening!";
  $("#greeting").text(msg).hide().fadeIn(500);

  if ($("#typedRole").length) {
    var roles = [
      "Computer Science Engineering Student",
      "Full-Stack Web Developer",
      "Python & MySQL Programmer",
      "Academic Peer Tutor"
    ];
    var roleIndex = 0;
    var charIndex = roles[0].length;
    var deleting = true;

    setInterval(function () {
      var current = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        $("#typedRole").text(current.substring(0, charIndex));
        if (charIndex === current.length) deleting = true;
      } else {
        charIndex--;
        $("#typedRole").text(current.substring(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
    }, 90);
  }

  // 5. Hero Mouse Spotlight & Animated Stats Counter
  $("#heroSection").on("mousemove", function (e) {
    var offset = $(this).offset();
    $("#heroGlow").css({
      left: e.pageX - offset.left + "px",
      top: e.pageY - offset.top + "px"
    });
  });

  $(".stat-num").each(function () {
    var $el = $(this);
    var target = parseFloat($el.data("target"));
    var decimals = parseInt($el.data("decimals"), 10);
    $({ val: 0 }).animate(
      { val: target },
      {
        duration: 1200,
        step: function () {
          $el.text(this.val.toFixed(decimals));
        },
        complete: function () {
          $el.text(target.toFixed(decimals));
        }
      }
    );
  });

  // 6. Interactive Skill Pill Selection
  $(".interactive-tags span").click(function () {
    $(this).toggleClass("selected-tag");
  });

  // 7. Collapsible Resume Sections + Animated Progress Meters
  function animateMeters($container) {
    $container.find(".meter-fill").each(function () {
      $(this).css("width", $(this).data("width"));
    });
  }

  $(".section").first().show();
  $(".toggle").first().addClass("open");
  animateMeters($(".section").first());

  $(".toggle").click(function () {
    $(this).toggleClass("open");
    var $sec = $(this).next(".section");
    $sec.slideToggle(250, function () {
      if ($sec.is(":visible")) {
        animateMeters($sec);
      }
    });
  });

  $("#expandAll").click(function () {
    $(".toggle").addClass("open");
    $(".section").slideDown(250, function () {
      animateMeters($(this));
    });
  });

  $("#collapseAll").click(function () {
    $(".toggle").removeClass("open");
    $(".section").slideUp(250);
  });

  // 8. Skill Category Filter Tabs
  $(".tab-btn").click(function () {
    $(".tab-btn").removeClass("active");
    $(this).addClass("active");
    var cat = $(this).data("filter");

    $(".skill-item").each(function () {
      if (cat === "all" || $(this).data("cat") === cat) {
        $(this).fadeIn(200);
      } else {
        $(this).fadeOut(150);
      }
    });
  });

  // 9. Live Resume Search & Filter
  $("#resumeSearch").on("keyup", function () {
    var query = $(this).val().toLowerCase().trim();
    var matches = 0;

    $(".resume-block").each(function () {
      var text = $(this).text().toLowerCase();
      if (query === "" || text.indexOf(query) !== -1) {
        $(this).show();
        if (query !== "") {
          $(this).find(".toggle").addClass("open");
          var $sec = $(this).find(".section").show();
          animateMeters($sec);
        }
        matches++;
      } else {
        $(this).hide();
      }
    });

    if (query === "") {
      $("#searchStatus").text("");
    } else if (matches === 0) {
      $("#searchStatus").text("No matching resume sections found.");
    } else {
      $("#searchStatus").text("Showing " + matches + " matching section(s).");
    }
  });

  // 10. Bio-data Dynamic Age Calculator & Declaration Toggle
  if ($("#computedAge").length) {
    var dob = new Date(2005, 7, 9); // 09-08-2005
    var today = new Date();
    var age = today.getFullYear() - dob.getFullYear();
    var m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    $("#computedAge").text(age + " years");
  }

  $("#verifyBiodata").click(function () {
    $("#declarationCard").slideToggle(250);
    $(this).text(function (_, text) {
      return text === "✓ Verify Declaration" ? "Hide Declaration" : "✓ Verify Declaration";
    });
  });

  // 11. Click-to-Copy Phone / Email with Toast Notification
  function showToast(text) {
    $("#toast").text(text).addClass("show");
    setTimeout(function () {
      $("#toast").removeClass("show");
    }, 2200);
  }

  $(".copyable").click(function () {
    var value = $(this).data("copy");
    if (navigator.clipboard && value) {
      navigator.clipboard.writeText(value);
      showToast("Copied: " + value);
    }
  });

  // 12. Interactive Contact Modal with jQuery Form Validation
  $(".open-contact").click(function () {
    $("#formSuccess").hide();
    $("#contactModal").css("display", "flex").hide().fadeIn(200);
  });

  $("#closeModal, #contactModal").click(function (e) {
    if (e.target === this) {
      $("#contactModal").fadeOut(200);
    }
  });

  $("#contactForm").submit(function (e) {
    e.preventDefault();
    $(".error-msg").text("");

    var name = $("#senderName").val().trim();
    var email = $("#senderEmail").val().trim();
    var msgText = $("#senderMsg").val().trim();
    var valid = true;

    if (name.length < 2) {
      $("#nameErr").text("Please enter your name.");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $("#emailErr").text("Please enter a valid email address.");
      valid = false;
    }
    if (msgText.length < 10) {
      $("#msgErr").text("Message should be at least 10 characters.");
      valid = false;
    }

    if (valid) {
      $("#formSuccess")
        .html("Thanks, <strong>" + $("<div>").text(name).html() + "</strong>! Your message is ready to send to <em>pravalikah98@gmail.com</em>.")
        .fadeIn(250);
      this.reset();
    }
  });
});
