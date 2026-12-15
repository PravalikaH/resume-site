$(document).ready(function () {
  // 1. Dynamic Footer Year
  $("#year").text(new Date().getFullYear());

  // 2. Persistent Dark / Light Theme Toggle
  function applyTheme(theme) {
    if (theme === "dark") {
      $("body").addClass("dark-mode");
      $("#themeToggle").text("☀️ Light");
    } else {
      $("body").removeClass("dark-mode");
      $("#themeToggle").text("🌙 Dark");
    }
  }

  var savedTheme = localStorage.getItem("siteTheme") || "light";
  applyTheme(savedTheme);

  $("#themeToggle").click(function () {
    var nextTheme = $("body").hasClass("dark-mode") ? "light" : "dark";
    localStorage.setItem("siteTheme", nextTheme);
    applyTheme(nextTheme);
  });

  // 3. Time-based Greeting & Typing Role Effect (Home Page)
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
        if (charIndex === current.length) {
          deleting = true;
        }
      } else {
        charIndex--;
        $("#typedRole").text(current.substring(0, charIndex));
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
    }, 95);
  }

  // 4. Interactive Skill Pill Selection
  $(".interactive-tags span").click(function () {
    $(this).toggleClass("selected-tag");
  });

  // 5. Collapsible Resume Sections with Rotating Arrow
  $(".section").first().show();
  $(".toggle").first().addClass("open");

  $(".toggle").click(function () {
    $(this).toggleClass("open");
    $(this).next(".section").slideToggle(250);
  });

  $("#expandAll").click(function () {
    $(".toggle").addClass("open");
    $(".section").slideDown(250);
  });

  $("#collapseAll").click(function () {
    $(".toggle").removeClass("open");
    $(".section").slideUp(250);
  });

  // 6. Live Resume Search & Filter
  $("#resumeSearch").on("keyup", function () {
    var query = $(this).val().toLowerCase().trim();
    var matches = 0;

    $(".resume-block").each(function () {
      var text = $(this).text().toLowerCase();
      if (query === "" || text.indexOf(query) !== -1) {
        $(this).show();
        if (query !== "") {
          $(this).find(".toggle").addClass("open");
          $(this).find(".section").show();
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

  // 7. Click-to-Copy Phone / Email with Toast Notification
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

  // 8. Back-to-Top Scroll Button
  $(window).scroll(function () {
    if ($(this).scrollTop() > 220) {
      $("#backToTop").fadeIn(200);
    } else {
      $("#backToTop").fadeOut(200);
    }
  });

  $("#backToTop").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 350);
  });
});
