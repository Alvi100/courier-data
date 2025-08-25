<?php
function fos_number_search_page_callback(){
?>
	<div class="wrap" id="fos_number_search_page">
		<div class="fos-container">
			<div style="display: flex; flex-direction: column;">
				<h1>Number Search</h1>
				<hr class="align-center">
			</div>
			<div class="fos-settings-section" style="margin-top: 1.5rem;">
				<h2>Enter Number</h2>
				<div style="display: flex; flex-direction: row; justify-content: space-between; align-items: end; background-color: #f1f4f9; padding: 1rem; gap: 1rem;">
					<div style="display: flex; flex-direction: column; gap: 0.5rem; flex-grow: 1;">
						<?php wp_nonce_field('fos_number_search', 'fos_number_search_nonce');?>
						<label for="fos_number_search" class="fos-settings-label">Input Number Without +88</label>
						<input class="fos-input-box" type="text" id="fos_number_search" name="fos_number_search" value="">
					</div>
					<input type="button" title="VALIDATE" id="fos-search-button" class="fos-button" value="SEARCH" style="height: 3rem;">
				</div>	
			</div>
			<div class="fos-settings-section" style="margin-top: 1.5rem;">
				<h2>Result</h2>
				<div style="display: flex; flex-direction: row; justify-content: space-between; align-items: end; background-color: #f1f4f9; padding: 1rem; gap: 1rem;">
					<table class="table table-bordered" id="fos_number_search_table" width="100%" cellspacing="0">
						<thead>
							<tr>
								<th class="left col1">Courier</th>
								<th>Total</th>
								<th>Delivered</th>
								<th>Returned</th>
								<th>Success Rate</th>
							</tr>
						</thead>
						<tbody>
							<tr>
								<td class="left col1">Paperfly</td>
								<td></td>
								<td class="bg-green"></td>
								<td class="bg-red"></td>
								<td>%</td>
							</tr>
							<tr>
								<td class="left col1">Pathao</td>
								<td></td>
								<td class="bg-green"></td>
								<td class="bg-red"></td>
								<td>%</td>
							</tr>
							<tr>
								<td class="left col1">RedX</td>
								<td></td>
								<td class="bg-green"></td>
								<td class="bg-red"></td>
								<td>%</td>
							</tr>
							<tr>
							<td class="left col1">Steadfast</td>
							<td></td>
							<td class="bg-green"></td>
							<td class="bg-red"></td>
							<td>%</td>
						</tr>
						</tbody>
						<tfoot>
							<tr>
								<th class="left col1">Total</th>
								<th></th>
								<th></th>
								<th></th>
								<th>%</th>
							</tr>
						</tfoot>
					</table>
				</div>
			</div>
		</div>
	</div>
	<script type="text/javascript">
		jQuery(document).ready(function($){
			$('#fos-search-button').on('click', function(){
				var fos_number_search = $('#fos_number_search').val();
				var fos_number_search_nonce = $('#fos_number_search_nonce').val();
				
				if(fos_number_search == ''){
					alert('Please enter a number.');
					return;
				}
				$('#fos_number_search_table').html('');
				$('#fos_number_search_table').html('<span id="plugin-check__spinner" class="spinner" style="float:none;visibility:visible;"></span>');
				
				var data = {
					action: 'fos_number_search',
					fos_number_search: fos_number_search,
					fos_number_search_nonce: fos_number_search_nonce
				};

				$.ajax({
					url: ajaxurl,
					type: 'POST',
					data: data,
					success: function(response) {
						if(response.success) {
							var cleanedData = JSON.stringify(response.data);
							var cleanedData_final = cleanedData.replace(/\\"/g, '"'); 
							$('#fos_number_search_table').html(cleanedData_final); 
						} else {
							alert('Error: ' + response.data.message);
						}
					},
					error: function(xhr, status, error) {
						alert('Something went wrong, please try again. Error: ' + error);
					}
				});
			});
		});
	</script>
<?php	
}
?>