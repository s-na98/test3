$(function () {

    /*=================================================
  スマホメニュー
  ===================================================*/
    // ハンバーガーメニューのクリックイベント
    $(".toggle_btn").on("click", function () {
        // .toggle_btnをクリックしたときに実行する
        //  function:実行する

        ($("header").toggleClass("open"));
    });
    // headerに対してopenクラスを追加または削除する。
    // クラスの追加と削除は、ハンバーガーメニューの表示と非表示を切り替えるために使用される。

    // toggleClassメソッドを使用することで、hamburgerクラスにopenクラスが存在する場合は削除、
    // 存在しない場合を追加する処理を自動で行ってくれる

    // #maskのエリアをクリックした時にメニューを閉じる
    $(".mask").on("click", function () {
        // #maskをクリックしたときに実行する
        $("header").toggleClass("open");

    });

    // リンクをクリックした時にメニューを閉じる
    $(".navi a").on("click", function () {
        // #navi aをクリックしたときに実行する

        $("header").toggleClass("open");
    });






    // ---------------------------------------------------------
    // 四季のよそおいswiper
    // ---------------------------------------------------------
    const swiper = new Swiper(".swiper", {
        loop: true, // ループ
        speed: 1500, // 少しゆっくり(デフォルトは300)
        effect: 'fade', // フェード
        autoplay: { // 自動再生
            delay: 2000,
            disableOnInteraction: false, // 矢印をクリックしても自動再生を止めない
        },
        // ページネーション
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        // 前後の矢印
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
    });


    // ---------------------------------------------------------
    // サイドバーカテゴリー表示
    // ---------------------------------------------------------

    let accordionDetails = '.js-details';
    let accordionSummary = '.js-details-summary';
    let accordionContent = '.js-details-content';
    let speed = 500;

    $(function () {
        // 初期状態を完全リセット
        $(accordionSummary).removeClass('is-active');
        $(accordionContent).hide();
        $(accordionDetails).removeAttr('open');


        $(accordionSummary).on("click", function (event) {
            event.preventDefault();

            const $currentSummary = $(this);
            const $currentDetails = $currentSummary.closest(accordionDetails);
            const $currentContent = $currentSummary.next(accordionContent);
            const isOpen = $currentSummary.hasClass('is-active');

            /* =========================
               layer1（メーカー・ブランドなど）
            ========================= */
            if ($currentDetails.hasClass('layer1')) {

                if (isOpen) {
                    // 全部閉じる
                    $(accordionSummary).removeClass('is-active');
                    $(accordionContent).stop(true, true).slideUp(speed);
                } else {
                    // 全リセットしてから開く
                    $(accordionSummary).removeClass('is-active');
                    $(accordionContent).stop(true, true).slideUp(speed);

                    $currentSummary.addClass('is-active');
                    $currentContent.stop(true, true).slideDown(speed);
                }
                return;
            }

            /* =========================
               layer2（濱文様など）
            ========================= */
            if ($currentDetails.hasClass('layer2')) {

                const $siblings = $currentDetails
                    .siblings('.js-details')
                    .find('> .js-details-summary.is-active');

                // 同階層を閉じる
                $siblings.removeClass('is-active');
                $siblings.next(accordionContent).stop(true, true).slideUp(speed);

                if (isOpen) {
                    $currentSummary.removeClass('is-active');
                    $currentContent.stop(true, true).slideUp(speed);
                } else {
                    $currentSummary.addClass('is-active');
                    $currentContent.stop(true, true).slideDown(speed);
                }
                return;
            }

            /* =========================
               layer3 以降（通常）
            ========================= */
            if (isOpen) {
                $currentSummary.removeClass('is-active');
                $currentContent.stop(true, true).slideUp(speed);
            } else {
                $currentSummary.addClass('is-active');
                $currentContent.stop(true, true).slideDown(speed);
            }

        });

    });

    $(function () {
        $(window).on('scroll load', function () {
            $('.season-text').each(function () {
                const elemTop = $(this).offset().top;
                const scroll = $(window).scrollTop();
                const windowHeight = $(window).height();

                if (scroll > elemTop - windowHeight + 100) {
                    $(this).addClass('is-active');
                }
            });
        });
    });

});
