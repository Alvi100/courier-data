<?php
/*
Plugin Name: Courier Data
Plugin URI: https://fakeordershield.com/
Description: <a href="https://fakeordershield.com/" target="_blank">Fake Order Shield</a>, the ultimate protector of your business.
Version: 4.7.1
Requires PHP: 7.4
Author: Branding Solutions
Author URI: https://fakeordershield.com/
Requires at least: 5.2
Tested up to: 6.5
Text Domain: fakeordershield

Copyright 2020-2024 Fake Order Shield
License: GPL (http://www.gnu.org/licenses/old-licenses/gpl-2.0.txt)
This project uses source that is GPL licensed.
*/

if (!defined('ABSPATH')){
	exit; // Exit if accessed directly.
}

/**
 * Root plugin URL
 */
function fos_get_root_url(){
    $local_path = __FILE__;
    if (DIRECTORY_SEPARATOR == '\\') { // Windows fix
        $local_path = basename(dirname(__FILE__)) . '/' . basename(__FILE__);
    }
    $plugin_url = plugins_url('', $local_path);
    return $plugin_url . '/';
}

/**
 * Load admin CSS/JS
 */
function fos_load_admin_assets(){
	wp_enqueue_style('fos-minitoggle-style', fos_get_root_url().'assets/css/minitoggle.css', array(), '1.1');
	wp_enqueue_style('fos-multi-selection', fos_get_root_url().'assets/css/multi-selection.css', array(), '1.1');
	wp_enqueue_style('fos-main-style', fos_get_root_url().'style.css', array(), time());

	wp_enqueue_script('fos-minitoggle-js', fos_get_root_url().'assets/js/minitoggle.js', array('jquery'), "1.0", true);
	wp_enqueue_script('fos-multi-selection', fos_get_root_url().'assets/js/multi-selection.v1.min.js', array('jquery'), "1.0", true);
	wp_enqueue_script('fos-main-js', fos_get_root_url().'assets/js/main.js', array('jquery'), time(), true);
}
add_action('admin_enqueue_scripts','fos_load_admin_assets');

/**
 * Admin Menu
 */
function fos_add_admin_menu() {
    add_menu_page(
        __('Number Search','fakeordershield'),
        __('Number Search','fakeordershield'),
        'manage_options',
        'fos-number-search',
        'fos_number_search_page_callback',
        'dashicons-chart-bar',
        56
    );
}
add_action('admin_menu', 'fos_add_admin_menu');

require_once('fos-number-search-page.php');
require_once('fos-handle-columns.php');

/**
 * Remove protocol from URL
 */
function fos_removeProtocol($url) {
	return preg_replace("/^https?:\/\/+/i", "", $url);
}

/**
 * Normalize Phone Number
 */
function fos_normalize_phone_number($phone_number) {
    $normalized = preg_replace('/[^\d+]/', '', $phone_number);
    if (substr($normalized, 0, 3) === '+88') {
        $normalized = substr($normalized, 3); // Strip +88 country code
    }
    return $normalized;
}

/**
 * Check if array is multidimensional
 */
function isMultidimensionalArray($array){
    if (!is_array($array)) return false;
    foreach ($array as $value) {
        if (is_array($value)) {
            return true;
        }
    }
    return false; 
}

/**
 * Get Order Details (Dummy for now)
 */
function fos_get_order_details($billing_phone){
    if (empty($billing_phone)){
        $data = [
            'message' => 'Billing Mobile no is empty.',
            'html' => 0
        ];
        return json_encode($data);
    }

    
    // Demo purpose
    $data = [];
    return json_encode($data);
}

/**
 * Extract courier-specific data
 */
function extractCourierData($data, $courier) {
    if (!is_array($data)) return null;
    foreach ($data as $courierData) {
        if (isset($courierData['courier']) && $courierData['courier'] === $courier) {
            return $courierData;
        }
    }
    return null; 
}

/**
 * Show customer courier stats in order admin
 */
add_action('woocommerce_admin_order_data_after_billing_address', 'fos_display_delivery_details_after_billing_address', 10, 1);
function fos_display_delivery_details_after_billing_address($order){
	if (!$order) {
		$delivery_details = ['message' => 'Order not found.','html' => 0];
    } else {
		$billing_phone = $order->get_billing_phone();
		$delivery_details = fos_get_order_details($billing_phone);
		$delivery_details = json_decode($delivery_details, true);
	}

	// Initialize all vars to prevent undefined warnings
	$successful_delivery_pathao = $total_delivery_pathao = $cancel_delivery_pathao = $success_ratio_pathao = 0;
	$successful_delivery_steadfast = $total_delivery_steadfast = $cancel_delivery_steadfast = $success_ratio_steadfast = 0;
	$successful_delivery_redx = $total_delivery_redx = $cancel_delivery_redx = $success_ratio_redx = 0;
	$successful_delivery_paperfly = $total_delivery_paperfly = $cancel_delivery_paperfly = $success_ratio_paperfly = 0;

?>
	<div class="fos-delivery-container">
		<div class="fos-delivery-header"><?php esc_html_e('Customer Reports', 'fakeordershield');?></div>
		<?php 
			if (is_array($delivery_details)){
				$pathaoData    = extractCourierData($delivery_details, 'pathao');
				$steadfastData = extractCourierData($delivery_details, 'steadfast');
				$redxData      = extractCourierData($delivery_details, 'redx');
				$paperflyData  = extractCourierData($delivery_details, 'paperfly');
				
				if ($pathaoData) {
					$successful_delivery_pathao = $pathaoData['successful_delivery_pathao'] ?? 0;
					$total_delivery_pathao      = $pathaoData['total_delivery_pathao'] ?? 0;
					$cancel_delivery_pathao     = $total_delivery_pathao - $successful_delivery_pathao;
					$success_ratio_pathao       = ($total_delivery_pathao > 0) ? round(($successful_delivery_pathao/$total_delivery_pathao)*100) : 0;
				}

				if ($steadfastData) {
					$successful_delivery_steadfast = $steadfastData['successful_delivery_steadfast'] ?? 0;
					$cancel_delivery_steadfast     = $steadfastData['cancel_delivery_steadfast'] ?? 0;
					$total_delivery_steadfast      = $successful_delivery_steadfast + $cancel_delivery_steadfast;
					$success_ratio_steadfast       = ($total_delivery_steadfast > 0) ? round(($successful_delivery_steadfast/$total_delivery_steadfast)*100) : 0;
				}
				
				if ($redxData) {
					$successful_delivery_redx = $redxData['successful_delivery_redx'] ?? 0;
					$total_delivery_redx      = $redxData['total_delivery_redx'] ?? 0;
					$cancel_delivery_redx     = $total_delivery_redx - $successful_delivery_redx;
					$success_ratio_redx       = ($total_delivery_redx > 0) ? round(($successful_delivery_redx/$total_delivery_redx)*100) : 0;
				}
				
				if ($paperflyData){
					$successful_delivery_paperfly = $paperflyData['successful_delivery_paperfly'] ?? 0;
					$cancel_delivery_paperfly     = $paperflyData['cancel_delivery_paperfly'] ?? 0;
					$total_delivery_paperfly      = $successful_delivery_paperfly + $cancel_delivery_paperfly;
					$success_ratio_paperfly       = ($total_delivery_paperfly > 0) ? round(($successful_delivery_paperfly/$total_delivery_paperfly)*100) : 0;
				}
				
				$successful_delivery_total = $successful_delivery_pathao + $successful_delivery_steadfast + $successful_delivery_redx + $successful_delivery_paperfly;
				$cancel_delivery_total     = $cancel_delivery_pathao + $cancel_delivery_steadfast + $cancel_delivery_redx + $cancel_delivery_paperfly;
				$total_delivery_total      = $total_delivery_pathao + $total_delivery_steadfast + $total_delivery_redx + $total_delivery_paperfly;
				$success_ratio_total       = ($total_delivery_total > 0) ? round(($successful_delivery_total/$total_delivery_total)*100) : 0;
		?>
			<div class="fos-delivery-info"><div><b><?php esc_html_e('Total Parcels','fakeordershield');?></b></div><div><?php echo esc_html($total_delivery_total);?></div></div>
			<div class="fos-delivery-info"><div><b><?php esc_html_e('Total Delivered','fakeordershield');?></b></div><div><?php echo esc_html($successful_delivery_total);?></div></div>
			<div class="fos-delivery-info"><div><b><?php esc_html_e('Total Returned','fakeordershield');?></b></div><div><?php echo esc_html($cancel_delivery_total);?></div></div>
			<div class="fos-delivery-info" style="overflow-x:auto">
				<table class="table table-bordered" width="100%">
					<thead>
						<tr><th>Courier</th><th>Total</th><th>Delivered</th><th>Returned</th><th>Success Rate</th></tr>
					</thead>
					<tbody>
						<tr><td>Pathao</td><td><?php echo esc_html($total_delivery_pathao);?></td><td class="bg-green"><?php echo esc_html($successful_delivery_pathao);?></td><td class="bg-red"><?php echo esc_html($cancel_delivery_pathao);?></td><td><?php echo esc_html($success_ratio_pathao);?>%</td></tr>
						<tr><td>Steadfast</td><td><?php echo esc_html($total_delivery_steadfast);?></td><td class="bg-green"><?php echo esc_html($successful_delivery_steadfast);?></td><td class="bg-red"><?php echo esc_html($cancel_delivery_steadfast);?></td><td><?php echo esc_html($success_ratio_steadfast);?>%</td></tr>
						<tr><td>RedX</td><td><?php echo esc_html($total_delivery_redx);?></td><td class="bg-green"><?php echo esc_html($successful_delivery_redx);?></td><td class="bg-red"><?php echo esc_html($cancel_delivery_redx);?></td><td><?php echo esc_html($success_ratio_redx);?>%</td></tr>
						<tr><td>Paperfly</td><td><?php echo esc_html($total_delivery_paperfly);?></td><td class="bg-green"><?php echo esc_html($successful_delivery_paperfly);?></td><td class="bg-red"><?php echo esc_html($cancel_delivery_paperfly);?></td><td><?php echo esc_html($success_ratio_paperfly);?>%</td></tr>
					</tbody>
					<tfoot><tr><th>Total</th><th><?php echo esc_html($total_delivery_total);?></th><th><?php echo esc_html($successful_delivery_total);?></th><th><?php echo esc_html($cancel_delivery_total);?></th><th><?php echo esc_html($success_ratio_total);?>%</th></tr></tfoot>
				</table>
			</div>
			<div class="fos-progress">
				<?php $failure_ratio_total = 100 - $success_ratio_total;?>
				<div class="fos-progress-bar" style="width: <?php echo esc_html($success_ratio_total);?>%; background:#1cc88a;">
					<p style="text-align:right; margin-right:5px;"><?php echo esc_html($success_ratio_total).'%';?></p>
				</div>
				<?php if($cancel_delivery_total > 0){?>
				<div class="fos-progress-bar" style="width: <?php echo esc_html($failure_ratio_total);?>%; background:#e74a3b;">
					<p style="text-align:left; margin-left:5px;"><?php echo esc_html($failure_ratio_total).'%';?></p>
				</div>
				<?php }?>
			</div>
		<?php } ?>
	</div>
<?php }

/**
 * AJAX Number Search
 */
add_action('wp_ajax_fos_number_search', 'fos_number_search' );
add_action('wp_ajax_nopriv_fos_number_search', 'fos_number_search' );
function fos_number_search() {
    if ( ! isset($_POST['fos_number_search_nonce']) || ! wp_verify_nonce($_POST['fos_number_search_nonce'], 'fos_number_search')) {
        wp_send_json_error(array('message' => 'Nonce verification failed'));
    }

    $fos_number_search = isset($_POST['fos_number_search']) ? sanitize_text_field($_POST['fos_number_search']) : '';
    if (empty($fos_number_search)) {
        wp_send_json_error(array('message' => 'No number provided'));
    }

    $delivery_details = fos_get_order_details($fos_number_search);
    $delivery_details = json_decode($delivery_details,true);

    if (empty($delivery_details)) {
        wp_send_json_error(array('message' => 'No delivery details found'));
    }

    wp_send_json_success(array('data' => $data_html));
}
