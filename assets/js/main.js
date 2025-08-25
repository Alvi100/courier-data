jQuery(document).ready(function($) {
	$('#fos_apiKey_submit').on('click', function() {
		$('#fos_apiKey_submit').prop('disabled', true);
		var fos_apiKey_nonce_value = $('#fos_apiKey_nonce').val();
		var fos_apiKey_value = $('#fos_apiKey').val();
		var fos_domain_value = $('#fos_domain').val();
		$('div#fos_apiKey_message').html('');
		$.ajax({
			type: 'POST',
			url: ajaxurl,
			data: {
				action: 'fos_apikey_validate',
				fos_apiKey_nonce: fos_apiKey_nonce_value,
				fos_apiKey: fos_apiKey_value,
				fos_domain: fos_domain_value
			},
			success: function(response){
				$('div#fos_apiKey_message').html(response);
				$('#fos_apiKey_submit').prop('disabled', false);
			},
			error: function(jqXHR, textStatus, errorThrown) {
				var errorMessage = "Request failed: " + textStatus + " - " + errorThrown;
				var errorHtml = '<p style="padding: 0.5rem; margin-bottom: 0; border-radius: 3px; background: #e74a3b; font-size: 14px;color: #fff;text-align: left;"> Error: '+ errorMessage +'</p>';
				$('div#fos_apiKey_message').html(errorHtml);
				$('#fos_apiKey_submit').prop('disabled', false);
			}
		});
	});
	
	$('#fos_ip_reputation_check').on('click', function() {
		$('#fos_ip_reputation_check').prop('disabled', true);
		var fos_apiKey_nonce_value = $('#fos_apiKey_nonce').val();
		var fos_server_ip = $('#fos_server_ip').val();

		$('div#fos_apiKey_message').html('');
		$.ajax({
			type: 'POST',
			url: ajaxurl,
			data: {
				action: 'fos_ip_reputation_check',
				fos_apiKey_nonce: fos_apiKey_nonce_value,
				fos_server_ip: fos_server_ip
			},
			success: function(response){
				$('div#fos_apiKey_message').html(response);
				$('#fos_ip_reputation_check').prop('disabled', false);
			},
			error: function(jqXHR, textStatus, errorThrown) {
				var errorMessage = "Request failed: " + textStatus + " - " + errorThrown;
				var errorHtml = '<p style="padding: 0.5rem; margin-bottom: 0; border-radius: 3px; background: #e74a3b; font-size: 14px;color: #fff;text-align: left;"> Error: '+ errorMessage +'</p>';
				$('div#fos_apiKey_message').html(errorHtml);
				$('#fos_ip_reputation_check').prop('disabled', false);
			}
		});
	});
	
	var fos_phone_validation =  $('#fos_phone_validation').val();
	$('#fos_phone_validation_toggle').minitoggle();
	if(fos_phone_validation == 1){
        $("#fos_phone_validation_toggle .minitoggle").addClass('active');
        $("#fos_phone_validation_toggle .toggle-handle").css("transform", "translate3d(36px, 0px, 0px)");
    }
	$('#fos_phone_validation_toggle').on("toggle", function(e){
        if (e.isActive)
            $("#fos_phone_validation").val(1);
        else
        $("#fos_phone_validation").val(0);
    });
	
	var fos_order_interval_validation = $('#fos_order_interval_validation').val();
	$('#fos_order_interval_toggle').minitoggle();
	if(fos_order_interval_validation == 1){
        $("#fos_order_interval_toggle .minitoggle").addClass('active');
        $("#fos_order_interval_toggle .toggle-handle").css("transform", "translate3d(36px, 0px, 0px)");
    }
	$('#fos_order_interval_toggle').on("toggle", function(e){
        if (e.isActive)
            $("#fos_order_interval_validation").val(1);
        else
        $("#fos_order_interval_validation").val(0);
    });
	
	var fos_google_sheet_integration =  $('#fos_google_sheet_integration').val();
	$('#fos_google_sheet_integration_toggle').minitoggle();
	if(fos_google_sheet_integration == 1){
        $("#fos_google_sheet_integration_toggle .minitoggle").addClass('active');
        $("#fos_google_sheet_integration_toggle .toggle-handle").css("transform", "translate3d(36px, 0px, 0px)");
    }
	$('#fos_google_sheet_integration_toggle').on("toggle", function(e){
        if (e.isActive)
            $("#fos_google_sheet_integration").val(1);
        else
        $("#fos_google_sheet_integration").val(0);
    });
	
	var fos_abandoned_checkout_tracker =  $('#fos_abandoned_checkout_tracker').val();
	$('#fos_abandoned_checkout_tracker_toggle').minitoggle();
	if(fos_abandoned_checkout_tracker == 1){
		$("#fos_abandoned_checkout_tracker_toggle .minitoggle").addClass('active');
		$("#fos_abandoned_checkout_tracker_toggle .toggle-handle").css("transform", "translate3d(36px, 0px, 0px)");
	}
	$('#fos_abandoned_checkout_tracker_toggle').on("toggle", function(e){
        if (e.isActive)
            $("#fos_abandoned_checkout_tracker").val(1);
        else
        $("#fos_abandoned_checkout_tracker").val(0);
    });
	
	
	$('.fos_get_order_ip_toggle').minitoggle();
	$('.fos_get_order_number_toggle').minitoggle();
	
	$(document).ready(function () {
		$('.fos-input-box.fos_get_order_ip').each(function () {
			if ($(this).val() === '1') {
				$(this).closest('td').find('.fos_get_order_ip_toggle .minitoggle').addClass('active');
				$(this).closest('td').find('.toggle-handle').css("transform", "translate3d(22px, 0px, 0px)");
			}
		});
	});
	
	$(document).on("toggle", ".fos_get_order_ip_toggle", function (e) {
		let inputField = $(this).closest('td').find('.fos-input-box.fos_get_order_ip');
		if (e.isActive) {
			inputField.val('1').trigger('change');
		} else {
			inputField.val('0').trigger('change');
		}
	});
	
	$(document).on('change', '.fos-input-box.fos_get_order_ip', function() {
		let blockType = $(this).attr('data-block-type');
		let ipValue = $(this).attr('data-order-ip');
		let fos_blocking_nonce_value = $('#fos_blocking_nonce').val();
		let fos_current_username = $('#fos_current_username').val();
		if ($(this).val() === '1') {
			$.ajax({
				url: ajaxurl,
				type: 'POST',
				data: {
					action: 'fos_check_and_block_ip_number',
					block_type: blockType,
					ip_value: ipValue,
					fos_blocking_nonce: fos_blocking_nonce_value,
                    fos_blocked_via: fos_current_username					
				},
				success: function(response) {
					if (response.success) {
						alert('IP blocked successfully!');
						location.reload();
					} else {
						alert('Error: ' + response.data);
					}
				},
				error: function() {
					alert('AJAX request failed.');
				}
			});
		} else if ($(this).val() === "0") {
			$.ajax({
				url: ajaxurl,
				type: 'POST',
				data: {
					action: 'fos_check_and_unblock_ip_number',
					block_type: blockType,
					ip_value: ipValue,
					fos_blocking_nonce: fos_blocking_nonce_value,					
				},
				success: function(response) {
					if (response.success) {
						alert('IP unblocked successfully!');
						location.reload();
					} else {
						alert('Error: ' + response.data);
					}
				},
				error: function() {
					alert('AJAX request failed.');
				}
			});
		}
	});
	
	$(document).ready(function () {
		$('.fos-input-box.fos_get_order_number').each(function () {
			if ($(this).val() === '1') {
				$(this).closest('td').find('.fos_get_order_number_toggle .minitoggle').addClass('active');
				$(this).closest('td').find('.toggle-handle').css("transform", "translate3d(22px, 0px, 0px)");
			}
		});
	});
	
	$(document).on("toggle", ".fos_get_order_number_toggle", function (e) {
		let inputField = $(this).closest('td').find('.fos-input-box.fos_get_order_number');
		if (e.isActive) {
			inputField.val('1').trigger('change'); 
		} else {
			inputField.val('0').trigger('change');
		}
	});
	
	$(document).on('change', '.fos-input-box.fos_get_order_number', function() {
		let blockType = $(this).attr('data-block-type');
		let numberValue = $(this).attr('data-order-number');
		let fos_blocking_nonce_value = $('#fos_blocking_nonce').val();
		let fos_current_username = $('#fos_current_username').val();
		if ($(this).val() === '1') {
			$.ajax({
				url: ajaxurl,
				type: 'POST',
				data: {
					action: 'fos_check_and_block_ip_number',
					block_type: blockType,
					number_value: numberValue,
					fos_blocking_nonce: fos_blocking_nonce_value,
                    fos_blocked_via: fos_current_username					
				},
				success: function(response) {
					if (response.success) {
						alert('Number blocked successfully!');
						location.reload();
					} else {
						alert('Error: ' + response.data);
					}
				},
				error: function() {
					alert('AJAX request failed.');
				}
			});
		} else if ($(this).val() === "0") {
			$.ajax({
				url: ajaxurl,
				type: 'POST',
				data: {
					action: 'fos_check_and_unblock_ip_number',
					block_type: blockType,
					number_value: numberValue,
					fos_blocking_nonce: fos_blocking_nonce_value,					
				},
				success: function(response) {
					if (response.success) {
						alert('Number unblocked successfully!');
						location.reload();
					} else {
						alert('Error: ' + response.data);
					}
				},
				error: function() {
					alert('AJAX request failed.');
				}
			});
		}
	});
	
	var modal = document.getElementById("fosBlockingModal");
	var modal_order_result = document.getElementById("fosOrderModal");
	var closeBtn = document.querySelectorAll(".fos-close");

	closeBtn.forEach(function(button) {
		button.addEventListener("click", function () {
			modal.style.display = "none";  
			modal_order_result.style.display = "none";
		});
	});

	window.addEventListener("click", function(event) {
		if (event.target === modal) {
			modal.style.display = "none";
		}
		if (event.target === modal_order_result) {
			modal_order_result.style.display = "none";
		}
	});

	$(document).on('ajaxSuccess', function () {
		$('#fos_blocking_results tbody .fos_get_order_number_toggle:not(.initialized), #fos_order_results tbody .fos_get_order_number_toggle:not(.initialized)').each(function () {
			$(this).minitoggle();
			$(this).addClass('initialized');
		});

		$('#fos_blocking_results tbody .fos-input-box.fos_get_order_number, #fos_order_results tbody .fos-input-box.fos_get_order_number').each(function () {
			if ($(this).val() === '1') {
				$(this).closest('td').find('.fos_get_order_number_toggle .minitoggle').addClass('active');
				$(this).closest('td').find('.toggle-handle').css("transform", "translate3d(22px, 0px, 0px)");
			}
		});
		$('#fos_blocking_results tbody .fos_get_order_ip_toggle:not(.initialized), #fos_order_results tbody .fos_get_order_ip_toggle:not(.initialized)').each(function () {
			$(this).minitoggle();
			$(this).addClass('initialized');
		});

		$('#fos_blocking_results tbody .fos-input-box.fos_get_order_ip, #fos_order_results tbody .fos-input-box.fos_get_order_ip').each(function () {
			if ($(this).val() === '1') {
				$(this).closest('td').find('.fos_get_order_ip_toggle .minitoggle').addClass('active');
				$(this).closest('td').find('.toggle-handle').css("transform", "translate3d(22px, 0px, 0px)");
			}
		});
	});
	
	//Order Search
	$('#fos_order_search_btn').on('click', function(event) {
		event.preventDefault();

		var fos_order_number = $('#fos_order_number').val();
		var fos_order_nonce_value = $('#fos_order_search_nonce').val();
		if (fos_order_number.trim() === '') {
			alert('Please enter a number to search.');
			return;
		}

		$.ajax({
			url: ajaxurl,
			type: 'POST',
			data: {
				action: 'fos_search_order',
				fos_order_number: fos_order_number,
				fos_order_search_nonce: fos_order_nonce_value,                    
			},
			beforeSend: function() {
				$('#fos_order_search_btn').prop('disabled', true).text('Searching...');
			},
			success: function(response) {
				$('#fos_order_search_btn').prop('disabled', false).text('Search');

				if (response.success) {
					modal_order_result.style.display = "flex";
					$('#fos_order_results tbody').html('');
					var row = '<tr>' +
						'<td>' + response.data.order_id + '</td>' +
						'<td>' + response.data.order_ip + '</td>' +
						'<td>' + response.data.billing_phone + '</td>' +
						'<td>' + response.data.order_date + '</td>' +
						'<td>' +
							'<div class="fos_get_order_ip_toggle"></div>' +
							'<input class="fos-input-box fos_get_order_ip" data-block-type="IP" data-order-ip="' + response.data.order_ip + '" type="hidden" value="' + response.data.blocked_ip + '">' +
						'</td>' +
						'<td>' +
							'<div class="fos_get_order_number_toggle"></div>' +
							'<input class="fos-input-box fos_get_order_number" data-block-type="Number" data-order-number="' + response.data.billing_phone + '" type="hidden" value="' + response.data.blocked_number + '">' +
						'</td>' +
					'</tr>';
					
					$('#fos_order_results tbody').append(row);
				} else {
					modal_order_result.style.display = "flex";
					$('#fos_order_results tbody').html('<tr><td colspan="6">' + response.data.message + '</td></tr>');
				}
			},
			error: function() {
				$('#fos_order_search_btn').prop('disabled', false).text('Search');
				alert('AJAX request failed. Please try again.');
			}
		});
	});
	//Orer Search End
	
    $('#fos_blocking_number_btn').on('click', function(event) {
        event.preventDefault();

        var fos_blocking_number = $('#fos_blocking_number').val();
        var fos_blocking_nonce_value = $('#fos_blocking_search_nonce').val();
        if (fos_blocking_number.trim() === '') {
            alert('Please enter a number to search.');
            return;
        }

        $.ajax({
            url: ajaxurl,
            type: 'POST',
            data: {
                action: 'fos_search_block_number',
                fos_blocking_number: fos_blocking_number,
                fos_blocking_search_nonce: fos_blocking_nonce_value,                    
            },
            beforeSend: function() {
                $('#fos_blocking_number_btn').prop('disabled', true).text('Searching...');
            },
            success: function(response) {
                $('#fos_blocking_number_btn').prop('disabled', false).text('Search');

                if (response.success) {
                    modal.style.display = "flex";
                    $('#fos_blocking_results tbody').html('');
                    let row = response.data;
                    let html = `<tr>
                        <td>${row.block_type}</td>
                        <td>${row.details}</td>
                        <td>${row.blocked_time}</td>
                        <td>${row.blocked_reason}</td>
                        <td>${row.blocked_hits}</td>
                        <td>${row.last_attempt}</td>
                        <td>
                            <div class="fos_get_order_number_toggle"></div>
                            <input class="fos-input-box fos_get_order_number" 
                                   data-block-type="${row.block_type}" 
                                   data-order-number="${row.details}" 
                                   type="hidden" value="1">
                        </td>
                    </tr>`;

                    $('#fos_blocking_results tbody').append(html);
                } else {
					modal.style.display = "flex";
                    $('#fos_blocking_results tbody').html('<tr><td colspan="7">No blocked records found.</td></tr>');
                }
            },
            error: function() {
                $('#fos_blocking_number_btn').prop('disabled', false).text('Search');
                alert('AJAX request failed. Please try again.');
            }
        });
    });
	
	$('#fos_blocking_ip_btn').on('click', function(event) {
        event.preventDefault();

        var fos_blocking_ip = $('#fos_blocking_ip').val();
        var fos_blocking_nonce_value = $('#fos_blocking_search_nonce').val();
        if (fos_blocking_ip.trim() === '') {
            alert('Please enter a ip to search.');
            return;
        }

        $.ajax({
            url: ajaxurl,
            type: 'POST',
            data: {
                action: 'fos_search_block_ip',
                fos_blocking_ip: fos_blocking_ip,
                fos_blocking_search_nonce: fos_blocking_nonce_value,                    
            },
            beforeSend: function() {
                $('#fos_blocking_ip_btn').prop('disabled', true).text('Searching...');
            },
            success: function(response) {
                $('#fos_blocking_ip_btn').prop('disabled', false).text('Search');

                if (response.success) {
                    modal.style.display = "flex";
                    $('#fos_blocking_results tbody').html('');
                    let row = response.data;
                    let html = `<tr>
                        <td>${row.block_type}</td>
                        <td>${row.details}</td>
                        <td>${row.blocked_time}</td>
                        <td>${row.blocked_reason}</td>
                        <td>${row.blocked_hits}</td>
                        <td>${row.last_attempt}</td>
                        <td>
                            <div class="fos_get_order_ip_toggle"></div>
                            <input class="fos-input-box fos_get_order_ip" 
                                   data-block-type="${row.block_type}" 
                                   data-order-ip="${row.details}" 
                                   type="hidden" value="1">
                        </td>
                    </tr>`;

                    $('#fos_blocking_results tbody').append(html);
                } else {
					modal.style.display = "flex";
                    $('#fos_blocking_results tbody').html('<tr><td colspan="7">No blocked records found.</td></tr>');
                }
            },
            error: function() {
                $('#fos_blocking_number_btn').prop('disabled', false).text('Search');
                alert('AJAX request failed. Please try again.');
            }
        });
    });
	
    $(document).on('click', '.fos-get-order-report', function () {
        let orderID = $(this).data('order-id');
        let nonce = $(this).data('nonce');
        if (!orderID || !nonce) {
            console.error('Missing order ID or nonce');
            return;
        }

        $.ajax({
            url: ajaxurl,
            type: 'POST',
            dataType: 'json',
            data: {
                action: 'fos_fetch_column_order_report',
                fos_column_order_report_id: orderID,
                fos_column_order_report_nonce: nonce
            },
            beforeSend: function () {
                $('#fos-order-report-result-' + orderID).html('<p>Loading...</p>');
            },
            success: function (response) {
                if (response.success) {
                    $('#fos-order-report-result-' + orderID).html(response.data);
                } else {
                    $('#fos-order-report-result-' + orderID).html('<p class="error">' + response.data + '</p>');
                }
            },
            error: function () {
                $('#fos-order-report-result-' + orderID).html('<p class="error">Failed to fetch data.</p>');
            }
        });
    });
	
	$(document).on('click', '.fos-get-order-ip-block', function () {
		let button = $(this);
		let blockType = button.attr('data-block-type');
		let ipValue = button.attr('data-order-ip');
		let fos_current_username = button.attr('data-current-user'); 
		let fos_blocking_nonce_value = button.attr('data-nonce');
		let actionType = button.text().trim().toLowerCase();
		
		console.log(fos_current_username);
		
		if (actionType === 'block ip') {
			$.ajax({
				url: ajaxurl,
				type: 'POST',
				data: {
					action: 'fos_check_and_block_ip_number',
					block_type: blockType,
					ip_value: ipValue,
					fos_blocked_via: fos_current_username,
					fos_blocking_nonce: fos_blocking_nonce_value
				},
				success: function(response) {
					if (response.success) {
						alert('IP blocked successfully!');
						button.text('Unblock IP');
					} else {
						alert('Error: ' + response.data);
					}
				},
				error: function() {
					alert('AJAX request failed.');
				}
			});
		} else if (actionType === 'unblock ip') {
			$.ajax({
				url: ajaxurl,
				type: 'POST',
				data: {
					action: 'fos_check_and_unblock_ip_number',
					block_type: blockType,
					ip_value: ipValue,
					fos_blocking_nonce: fos_blocking_nonce_value
				},
				success: function(response) {
					if (response.success) {
						alert('IP unblocked successfully!');
						button.text('Block IP');
					} else {
						alert('Error: ' + response.data);
					}
				},
				error: function() {
					alert('AJAX request failed.');
				}
			});
		}
		
	});
	
	$(document).on('click', '.fos-get-order-number-block', function () {
		let button = $(this);
		let blockType = button.attr('data-block-type');
		let numberValue = button.attr('data-order-number');
		let fos_current_username = button.attr('data-current-user'); 
		let fos_blocking_nonce_value = button.attr('data-nonce');
		let actionType = button.text().trim().toLowerCase();
		
		console.log(fos_current_username);
		
		if (actionType === 'block number') {
			$.ajax({
				url: ajaxurl,
				type: 'POST',
				data: {
					action: 'fos_check_and_block_ip_number',
					block_type: blockType,
					number_value: numberValue,
					fos_blocked_via: fos_current_username,
					fos_blocking_nonce: fos_blocking_nonce_value
				},
				success: function(response) {
					if (response.success) {
						alert('Number blocked successfully!');
						button.text('Unblock Number');
					} else {
						alert('Error: ' + response.data);
					}
				},
				error: function() {
					alert('AJAX request failed.');
				}
			});
		} else if (actionType === 'unblock number') {
			$.ajax({
				url: ajaxurl,
				type: 'POST',
				data: {
					action: 'fos_check_and_unblock_ip_number',
					block_type: blockType,
					number_value: numberValue,
					fos_blocking_nonce: fos_blocking_nonce_value
				},
				success: function(response) {
					if (response.success) {
						alert('Number unblocked successfully!');
						button.text('Block Number');
					} else {
						alert('Error: ' + response.data);
					}
				},
				error: function() {
					alert('AJAX request failed.');
				}
			});
		}
		
	});
	
	var fos_report_in_order_list = $('#fos_report_in_order_list').val();
	$('#fos_report_in_order_list_toggle').minitoggle();
	if(fos_report_in_order_list == 1){
        $("#fos_report_in_order_list_toggle .minitoggle").addClass('active');
        $("#fos_report_in_order_list_toggle .toggle-handle").css("transform", "translate3d(36px, 0px, 0px)");
    }
	$('#fos_report_in_order_list_toggle').on("toggle", function(e){
        if (e.isActive)
            $("#fos_report_in_order_list").val(1);
        else
        $("#fos_report_in_order_list").val(0);
    });
	
	var fos_block_in_order_list = $('#fos_block_in_order_list').val();
	$('#fos_block_in_order_list_toggle').minitoggle();
	if(fos_block_in_order_list == 1){
        $("#fos_block_in_order_list_toggle .minitoggle").addClass('active');
        $("#fos_block_in_order_list_toggle .toggle-handle").css("transform", "translate3d(36px, 0px, 0px)");
    }
	$('#fos_block_in_order_list_toggle').on("toggle", function(e){
        if (e.isActive)
            $("#fos_block_in_order_list").val(1);
        else
        $("#fos_block_in_order_list").val(0);
    });
	
	$(document).on('click', '.fos-abandoned-checkout-contacted', function () {
		let button = $(this);
		let abandoned_checkout_id = button.attr('data-abandoned-checkout-id');
		let contacted = parseInt(button.attr('data-contacted'), 10); // Convert to integer
		let checkout_nonce = button.attr('data-abandoned-checkout-nonce');

		if (contacted === 0 || contacted === 1) {
			button.prop('disabled', true);

			$.ajax({
				url: ajaxurl,
				type: 'POST',
				data: {
					action: 'fos_abandoned_checkout_contacted',
					abandoned_checkout_id: abandoned_checkout_id,
					contacted: contacted,
					checkout_nonce: checkout_nonce
				},
				success: function (response) {
					if (response.success) {
						let newStatus = parseInt(response.data, 10);
						button.text(newStatus === 1 ? 'YES' : 'NO');
						button.attr('data-contacted', newStatus);
					} else {
						alert('Error: ' + response.data);
					}
				},
				error: function () {
					alert('AJAX request failed.');
				},
				complete: function () {
					button.prop('disabled', false);
				}
			});
		}
	});
	
	$('#fos-download-button').on('click', function(e) {
		e.preventDefault();
		const $progress = $('#fos-progress');
		$progress.html('Initializing download... 0%').removeClass('error success').addClass('active');

		// Reset progress file
		$.post(ajaxurl, { action: 'fos_reset_progress' });

		// Start plugin download
		const downloadRequest = $.ajax({
			url: ajaxurl,
			type: 'POST',
			data: { action: 'fos_download_plugin' },
			success: function(response) {
				if (response.success) {
					$progress.html('<span class="success">' + response.data.message + '</span>');
				} else {
					$progress.html('<span class="error">' + response.data.message + '</span>');
				}
				$progress.removeClass('active');
			},
			error: function(xhr) {
				let errorMsg = 'Connection error';
				if (xhr.responseJSON?.data?.message) {
					errorMsg = xhr.responseJSON.data.message;
				}
				$progress.html('<span class="error">' + errorMsg + '</span>').removeClass('active');
			}
		});

		// Poll for progress
		const progressInterval = setInterval(function() {
			if (!$progress.hasClass('active')) {
				clearInterval(progressInterval);
				return;
			}

			$.post(ajaxurl, {
				action: 'fos_get_download_progress',
				_: Date.now() // prevent cache
			}, function(response) {
				if (response.success) {
					const { progress, downloaded, total, status } = response.data;
					$progress.html(`${status} ${progress}% (${formatBytes(downloaded)}/${formatBytes(total)})`);

					if (progress >= 100 && /complete/i.test(status)) {
						$progress.removeClass('active').addClass('success');
						clearInterval(progressInterval);
					}
				}
			});
		}, 500);

		// Warn before leaving the page
		$(window).on('beforeunload.fos', function() {
			if ($progress.hasClass('active')) {
				downloadRequest.abort();
				return 'The download is in progress. Are you sure you want to leave?';
			}
		});

		function formatBytes(bytes) {
			if (bytes === 0) return '0 Bytes';
			const k = 1024;
			const sizes = ['Bytes', 'KB', 'MB', 'GB'];
			const i = Math.floor(Math.log(bytes) / Math.log(k));
			return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
		}
	});

    $(".jp-multiselect").jQueryMultiSelection();
	$('#fos_google_sheet_data_save').on('click', function(e) {
		e.preventDefault(); 
		$('select[name="fos_order_fields_to[]"] option').prop('selected', true);
		$('#fos_google_sheets_integration_settings form').submit();
	});
    
	$('#abandoned_checkouts_pagination').on('change', function() {
        var selectedPage = $(this).val();
        var currentUrl = new URL(window.location.href);
        currentUrl.searchParams.set('abandoned_checkout', selectedPage);
        window.location.href = currentUrl.toString();
    });
	
	$('#woocommerce_orders_pagination').on('change', function() {
        var selectedPage = $(this).val();
        var currentUrl = new URL(window.location.href);
        currentUrl.searchParams.set('paged', selectedPage);
        window.location.href = currentUrl.toString();
    });
	
	$('#blocked_pagination').on('change', function() {
        var selectedPage = $(this).val();
        var currentUrl = new URL(window.location.href);
        currentUrl.searchParams.set('blocked', selectedPage);
        window.location.href = currentUrl.toString();
    });
});