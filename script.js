$(document).ready(function () {
  // Footer year (all pages)
  $("#year").text(new Date().getFullYear());

  // Greeting (home page)
  var h = new Date().getHours();
  var msg = h < 12 ? "Good Morning!" : h < 17 ? "Good Afternoon!" : "Good Evening!";
  $("#greeting").text(msg).hide().fadeIn(500);

  // Collapsible sections (resume page)
  $(".section").first().show();
  $(".toggle").css("cursor", "pointer").click(function () {
    $(this).next(".section").slideToggle(250);
  });

  // Expand / collapse all buttons
  $("#expandAll").click(function () {
    $(".section").slideDown(250);
  });

  $("#collapseAll").click(function () {
    $(".section").slideUp(250);
  });
});
