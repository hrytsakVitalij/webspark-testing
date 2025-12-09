$(document).ready(function () {

  //custom calendar
  flatpickr(".custom-datepicker");
  //end

  //change grid/list view
  $('.grid-view-item').on('click', function () {
    var $this = $(this),
        $this_grid = $(this).data('grid');

    $('.grid-view-item').removeClass('active');
    $this.addClass('active');

    $('.grid-content').removeClass('grid list').addClass($this_grid);
  })
  //end
})