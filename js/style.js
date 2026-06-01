"use strict";
$(function () {
  // 初回アクセスかチェック
  if (!sessionStorage.getItem("fadeShown")) {
    // アニメーションを実行
    setTimeout(() => {
      $(".fade p").fadeIn(1600);
    }, 500);
    setTimeout(() => {
      $(".fade").fadeOut(500);
    }, 2500);

    // 一度表示したことを記録
    sessionStorage.setItem("fadeShown", "true");
  } else {
    // 2回目以降は.fadeを非表示にしておく
    $(".fade").hide();
  }
});

$(document).ready(function () {
  $("#openModal").click(function () {
    $("#modalOverlay, #modalWindow").removeClass("hidden");
  });

  $("#closeModal, #modalOverlay").click(function () {
    $("#modalOverlay, #modalWindow").addClass("hidden");
  });
});

$(function () {
  // ハンバーガーメニューのトグル
  $(".hamburger").on("click", function () {
    $(this).toggleClass("active");
    $(".header-item").stop().slideToggle(300);
  });

  // リサイズ時にPCビューだったらメニューを強制表示＆ハンバーガー戻す
  $(window)
    .on("resize", function () {
      const windowWidth = $(window).width();
      if (windowWidth > 768) {
        $(".header-item").show(); // ← PCサイズなら常に表示
        $(".hamburger").removeClass("active"); // ×マーク解除
      } else {
        $(".header-item").hide(); // ← スマホサイズなら閉じた状態でスタート
      }
    })
    .trigger("resize"); // 初回実行
});

$(function () {
  function checkScroll() {
    const scroll = $(window).scrollTop();
    const windowHeight = $(window).height();

    $("section").each(function () {
      const boxHeight = $(this).offset().top;
      if (scroll + windowHeight > boxHeight && !$(this).hasClass("is-active")) {
        $(this).addClass("is-active");
      }
    });
  }

  $(window).on("scroll", checkScroll);
  checkScroll(); // ← 初回実行
});
