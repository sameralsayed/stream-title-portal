(function () {
  function showSeason(season) {
    $(".season-pill").removeClass("active");
    $('.season-pill[data-season="' + season + '"]').addClass("active");

    $("#episodeRail .episode-card").each(function () {
      $(this).toggleClass("is-hidden", String($(this).data("season")) !== String(season));
    });
  }

  function shuffleTitles() {
    const $grid = $("#relatedGrid");
    const cards = $grid.children(".related-card").get().sort(function () {
      return Math.random() - 0.5;
    });
    $grid.append(cards);
  }

  $(function () {
    $(".season-pill").on("click", function () {
      showSeason($(this).data("season"));
    });

    $("#shuffleBtn").on("click", shuffleTitles);

    $("#watchNowBtn").on("click", function () {
      $("#heroNotice").addClass("success").text("Launching episode one in your queue.");
    });

    $("#trailerBtn").on("click", function () {
      $("#heroNotice").addClass("success").text("Opening the trailer preview.");
    });
  });
})();
