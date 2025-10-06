<section class="slider-problems">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">

        <?php

        // print_r($content);

        ?>

        <div class="contenent-pagination">
          <h3><?php echo $content['title']; ?></h3>
          <div class="pagination-wrap">

          </div>
        </div>

        <div class="slider-wrap">
          <div class="swiper mySwiper">
            <div class="swiper-wrapper">
              <!--<div class="swiper-slide">
                Text 1
              </div>
              <div class="swiper-slide">
                Text 2
              </div>
              <div class="swiper-slide">
                Text 3
              </div>
              <div class="swiper-slide">
                Text 4
              </div>-->
              <?php
              for ($i = 1; $i <= 4; $i++) {
                $itemContent = $content["item_slider_$i"];
              ?>
                <div class="swiper-slide">
                  <div class="content-wrap">


                    <div class="illustration">
                      <img src="<?php echo $itemContent['illustration']; ?>" alt="<?php echo $itemContent['title']; ?>">
                    </div>

                    <div class="icon-circle">
                      <!--<img src="<?php echo _image("icon-circle-grid-background.svg"); ?>" alt="How it works base">-->
                      <img src="<?php echo $itemContent['icon']; ?>" alt="<?php echo $itemContent['title']; ?>">
                    </div>

                    <h3>
                      <?php echo $itemContent['title']; ?>
                    </h3>
                    <p>
                      <?php echo $itemContent['paragraph']; ?>
                    </p>

                  </div>
                </div>
              <?php
              }
              ?>
            </div>

            <!--<div class="swiper-button-next"></div>
            <div class="swiper-button-prev"></div>
            <div class="swiper-pagination"></div>-->

          </div>
        </div>

      </div>
    </div>
  </div>
</section>

<?php

if (!isset($GLOBALS['slider-problems-scripts-are-added'])) {
  $GLOBALS['slider-problems-scripts-are-added'] = true;
?>
  <script>
    window.addEventListener('DOMContentLoaded', function() {
      $('.slider-problems').each(function(i) {

        const id = `slider-problem-${i}`;
        const id_section = `section-${id}`;
        $(this).attr('id', id_section)
        $(this).find('.swiper').attr('id', id);

        new Swiper(`#${id}`, {
          spaceBetween: 30,
          effect: "fade",
          /*navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
          },*/
          pagination: {
            el: `#${id_section} .pagination-wrap`,
            clickable: true,
          },


          autoplay: {
            delay: 5 * 1000,
            disableOnInteraction: false,
          }

        });


      });
    });
  </script>
<?php
}

?>