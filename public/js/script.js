(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()

const texSwitch = document.getElementById('switchCheckDefault');
        texSwitch.addEventListener('click', () => {
        const gstElements = document.getElementsByClassName('GST');
        const basePriceElements = document.querySelectorAll('.basePrice');

        // Use the first GST to check current toggle state
        const isGstVisible = gstElements[0]?.style.display === 'inline';

        basePriceElements.forEach((el) => {
            const originalPrice = parseFloat(el.getAttribute('data-price'));

            if (!isGstVisible) {
                // Show GST and add 18% to each price
                const gstPrice = originalPrice * 1.18;
                el.innerText = Math.round(gstPrice).toLocaleString('en-IN');
            } else {
                // Revert to original price
                el.innerText = originalPrice.toLocaleString('en-IN');
            }
        });

        // Toggle GST text visibility
        for (let gstElement of gstElements) {
            gstElement.style.display = isGstVisible ? 'none' : 'inline';
        }
    });


    const FILTER_WIDTH = 102;
    const filterBox = document.getElementById('filterBox');
    const leftArrow = document.getElementById('leftArrow');
    const rightArrow = document.getElementById('rightArrow');

    leftArrow.onclick = function() {
        filterBox.scrollBy({
            left: -FILTER_WIDTH,
            behavior: 'smooth'
        });
    };
    rightArrow.onclick = function() {
        filterBox.scrollBy({
            left: FILTER_WIDTH,
            behavior: 'smooth'
        });
    };