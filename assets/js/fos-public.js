jQuery(document).ready(function($) {
	let emailField = $('#billing_email');
    let phoneField = $('#billing_phone');
	let firstNameField = $('#billing_first_name');
	let lastNameField  = $('#billing_last_name');
	let address1Field  = $('#billing_address_1');
	let address2Field  = $('#billing_address_2');
    let timeoutId;
	
	function sendAbandonedData() {
		let email = emailField.val();
        let phone = phoneField.val();
		let firstName = firstNameField.val();
		let lastName = lastNameField.val();
		let address = address1Field.val() + ' ' + address2Field.val();
		
		if (email || phone) {
			$.ajax({
				url: abandoned_checkout_ajax.url,
				type: 'POST',
				data: {
                    action: 'fos_abandoned_checkout',
                    email: email,
                    phone: phone,
					firstName: firstName,
					lastName: lastName,
					address: address,
                    abandoned_checkout_tracker: abandoned_checkout_ajax.nonce,
                },
				success: function(response) {
                    console.log('Abandoned data saved:', response);
                },
                error: function(error) {
                    console.error('Error saving abandoned data:', error);
                }
			});	
		}
	}
	
	function handleInputChange() {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(sendAbandonedData, 1000);
    }
	
	emailField.on('input', handleInputChange);
    phoneField.on('input', handleInputChange);
	
	setTimeout(sendAbandonedData,3000);
});	