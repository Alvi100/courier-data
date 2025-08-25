<?php
// Initialize the admin columns
add_action('admin_init', 'fos_initialize_custom_order_columns');
function fos_initialize_custom_order_columns() {
	add_filter('manage_edit-shop_order_columns', 'fos_order_report_custom_columns', 11);
	add_action('manage_shop_order_custom_column', 'fos_order_report', 10, 2);
	
	add_filter('woocommerce_shop_order_list_table_columns', 'fos_order_report_custom_columns');
	add_action('woocommerce_shop_order_list_table_custom_column', 'fos_order_report', 10, 2);
}

function fos_order_report_custom_columns($columns) {
	$fos_report_in_order_list = get_option('fos_report_in_order_list',0);
	
	if ($fos_report_in_order_list == 1) {
		$columns['fos_order_report'] = __('FOS Order Report', 'fakeordershield');
	}
	
	return $columns;
}

function fos_order_report($column, $order) {
    if ($column === 'fos_order_report') {
        $order_id = $order->get_id();
        $nonce = wp_create_nonce('fos_column_order_report');
        echo '<div class="fos-report-container">';
        echo '<button type="button" class="button-primary fos-get-order-report"
                data-order-id="'.esc_attr($order_id).'" 
                data-nonce="'.esc_attr($nonce).'">'. 
                esc_html(__('Check Report', 'fakeordershield')).'</button>';
        echo '<div class="fos-order-report-result" id="fos-order-report-result-'.esc_attr($order_id).'" style="margin-top:5px;"></div>';
        echo '</div>';
    }
}

add_action('wp_ajax_fos_fetch_column_order_report', 'fos_fetch_column_order_report');
add_action('wp_ajax_nopriv_fos_fetch_column_order_report', 'fos_fetch_column_order_report');

function fos_fetch_column_order_report() {
    if (!isset($_POST['fos_column_order_report_nonce']) || !wp_verify_nonce($_POST['fos_column_order_report_nonce'], 'fos_column_order_report')) {
        wp_send_json_error('Invalid nonce.');
        wp_die();
    }
    
    $order_id = isset($_POST['fos_column_order_report_id']) ? absint($_POST['fos_column_order_report_id']) : 0;
    
    if ($order_id) {
        $order = wc_get_order($order_id);
        if ($order) {
            $billing_phone = $order->get_billing_phone();
			if(!empty($billing_phone)) {
				$delivery_details = fos_get_order_details($billing_phone);
				$delivery_details = json_decode($delivery_details,true);
				$delivery_details_isMultidimensional = isMultidimensionalArray($delivery_details);
				
				if($delivery_details_isMultidimensional === false) {
					$data = isset($delivery_details['message']) ? $delivery_details['message'] : 'No data found';
				} else {
					// initialize variables to avoid undefined issues
					$successful_delivery_pathao = $total_delivery_pathao = $cancel_delivery_pathao = $success_ratio_pathao = 0;
					$successful_delivery_steadfast = $total_delivery_steadfast = $cancel_delivery_steadfast = $success_ratio_steadfast = 0;
					$successful_delivery_redx = $total_delivery_redx = $cancel_delivery_redx = $success_ratio_redx = 0;
					$successful_delivery_paperfly = $total_delivery_paperfly = $cancel_delivery_paperfly = $success_ratio_paperfly = 0;

					$pathaoData = extractCourierData($delivery_details, 'pathao');
					$steadfastData = extractCourierData($delivery_details, 'steadfast');
					$redxData = extractCourierData($delivery_details, 'redx');
					$paperflyData = extractCourierData($delivery_details, 'paperfly');
					
					if ($pathaoData) {
						$successful_delivery_pathao = $pathaoData['successful_delivery_pathao'];
						$total_delivery_pathao = $pathaoData['total_delivery_pathao'];
						$cancel_delivery_pathao = $total_delivery_pathao - $successful_delivery_pathao;
						$success_ratio_pathao = ($total_delivery_pathao > 0) ? round(($successful_delivery_pathao/$total_delivery_pathao)*100) : 0;
					}
					if ($steadfastData) {
						$successful_delivery_steadfast = $steadfastData['successful_delivery_steadfast'];
						$cancel_delivery_steadfast = $steadfastData['cancel_delivery_steadfast'];
						$total_delivery_steadfast = $successful_delivery_steadfast + $cancel_delivery_steadfast;
						$success_ratio_steadfast = ($total_delivery_steadfast > 0) ? round(($successful_delivery_steadfast/$total_delivery_steadfast)*100) : 0;
					}
					if ($redxData) {
						$successful_delivery_redx = $redxData['successful_delivery_redx'];
						$total_delivery_redx = $redxData['total_delivery_redx'];
						$cancel_delivery_redx = $total_delivery_redx - $successful_delivery_redx;
						$success_ratio_redx = ($total_delivery_redx > 0) ? round(($successful_delivery_redx/$total_delivery_redx)*100) : 0;
					}
					if ($paperflyData){
						$successful_delivery_paperfly = $paperflyData['successful_delivery_paperfly'];
						$cancel_delivery_paperfly = $paperflyData['cancel_delivery_paperfly'];
						$total_delivery_paperfly = $successful_delivery_paperfly + $cancel_delivery_paperfly;
						$success_ratio_paperfly = ($total_delivery_paperfly > 0) ? round(($successful_delivery_paperfly/$total_delivery_paperfly)*100) : 0;
					}					
					
					$successful_delivery_total = $successful_delivery_pathao + $successful_delivery_steadfast + $successful_delivery_redx + $successful_delivery_paperfly;
					$cancel_delivery_total = $cancel_delivery_pathao + $cancel_delivery_steadfast + $cancel_delivery_redx + $cancel_delivery_paperfly;
					$total_delivery_total = $total_delivery_pathao + $total_delivery_steadfast + $total_delivery_redx + $total_delivery_paperfly;
					$success_ratio_total = ($total_delivery_total > 0) ? round(($successful_delivery_total/$total_delivery_total)*100) : 0;
					
					$data_body  = '<p><span>Number: </span>'.esc_html($billing_phone).'</p>';
					$data_body  .= '<p><span>Total: </span>'.esc_html($total_delivery_total).'</p>';
					$data_body .= '<p><span>Success: </span>'.esc_html($successful_delivery_total).'</p>';
					$data_body .= '<p><span>Failed: </span>'.esc_html($cancel_delivery_total).'</p>';
					$data_body .= '<p><span>Ratio: </span>'.esc_html($success_ratio_total).'%</p>';
					
					$data = $data_body;
				}
				
				wp_send_json_success($data);
			} else {
				wp_send_json_error('Billing Phone not found.');
			}
        } else {
            wp_send_json_error('Order not found.');
        }
    } else {
        wp_send_json_error('Invalid order ID.');
    }
    
    wp_die();
}


