<section class="pricing-plans">
  <div class="container">
    <div class="row">
      <div class="col-lg-12">

        <div class="heading-content">
          <h3>Pricing <span>Plans</span></h3>
          <p>Privacy-first plans for every type of user. Upgrade only when you need more.</p>
        </div>

        <div class="buttons-toolbar-centered">
          <div class="btn-group" role="group" aria-label="Basic radio toggle button group">
            <input type="radio" class="btn-check" name="pay-monthly-or-yearly" id="check-pay-monthly" autocomplete="off" checked>
            <label class="btn btn-outline-light" for="check-pay-monthly">Pay monthly</label>

            <input type="radio" class="btn-check" name="pay-monthly-or-yearly" id="check-pay-yearly" autocomplete="off">
            <label class="btn btn-outline-light" for="check-pay-yearly">
              Pay yearly <span class="badge text-bg-warning">Save 20%</span>
            </label>
          </div>
        </div>


        <div class="pricing-panels">
          <?php
          for($i=0;$i<4;$i++){
            ?>

            <div class="pricing-panel <?php if($i==1)echo 'light'; ?>">
              

              <div class="heading-wrapper">
                <div class="icon-circle">
                  <img src="<?php echo _image('coin-star-swap.svg'); ?>" alt="Free Plan">
                </div>
                <h4>Free Plan</h4>
              </div>


              <div class="content-wrapper <?php if($i==1)echo 'light'; ?>">
                <div class="badge badge-pricing-label secondary">Free</div>
                <div class="badge badge-pricing-label warning">Save up to 20%</div>
                <h3>Free</h3>
                <h3>
                  $9.99
                  <small>/month</small>
                </h3>
                <hr>
                <p>Ideal for minimalists just getting started.</p>
                <ul>
                  <li>1 GB Storage</li>
                  <li>1 User</li>
                  <li>Limited AI Queries</li>
                  <li>Secure file uploads</li>
                  <li>Ask basic questions</li>
                  <li>End-to-end encryption</li>
                </ul>
                <?php
                if($i===1){
                  ?>
                  <div class="btn btn-dark btn-have-arrow btn-less-round d-block">
                    Get started
                  </div>
                  <?php
                }
                else{
                  ?>
                  <div class="btn btn-light btn-have-arrow btn-less-round d-block">
                    Get started
                  </div>
                  <?php
                }
                ?>
              </div>


            </div>

            <?php
          }
          ?>
        </div>





      </div>
    </div>
  </div>
</section>