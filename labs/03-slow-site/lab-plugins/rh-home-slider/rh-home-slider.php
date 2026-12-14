<?php
/**
 * Plugin Name: Home Slider (lab)
 * Description: LAB ONLY. Stand-in for a typical homepage slider plugin, used to reproduce a slow WordPress site. Not a real product.
 * Version: 2.4.0
 */
if ( ! defined( 'ABSPATH' ) ) exit;
function rhs_opts() {
	return wp_parse_args( get_option( 'rhs_options', array() ), array( 'size' => 'full', 'lazy' => '0', 'scripts' => 'header' ) );
}
add_action( 'wp_enqueue_scripts', function () {
	if ( ! is_front_page() ) return;
	$o = rhs_opts();
	$footer = $o['scripts'] === 'footer';
	if ( $footer ) {
		wp_enqueue_script( 'rhs-slider', plugins_url( 'slider.min.js', __FILE__ ), array(), '2.4.0', array( 'in_footer' => true, 'strategy' => 'defer' ) );
	} else {
		// header mode: the whole unminified library + jQuery (unminified) in <head>, blocking.
		wp_enqueue_script( 'rhs-jquery-full', includes_url( 'js/jquery/jquery.js' ), array(), '3.7.1', false );
		wp_enqueue_script( 'rhs-slider', plugins_url( 'slider.bundle.js', __FILE__ ), array( 'rhs-jquery-full' ), '2.4.0', false );
	}
	wp_enqueue_style( 'rhs-slider', plugins_url( 'slider.css', __FILE__ ), array(), '2.4.0' );
} );
function rhs_html() {
	$o = rhs_opts();
	$ids = get_option( 'rhs_slides', array() );
	$caps = array( 'Winter flu shots are now available', 'Same-week appointments for new patients', 'Family dentistry under one roof', 'Book online in under two minutes', 'Children welcome at every visit' );
	$out = '<section class="rhs" aria-label="Clinic news"><div class="rhs__track">';
	foreach ( $ids as $i => $id ) {
		if ( $o['size'] === 'full' ) {
			$src = wp_get_original_image_url( $id );
			$img = sprintf( '<img src="%s" alt="%s" width="4200" height="2800" loading="eager">', esc_url( $src ), esc_attr( $caps[ $i % 5 ] ) );
		} else {
			$img = wp_get_attachment_image( $id, 'large', false, array(
				'alt' => $caps[ $i % 5 ],
				'loading' => ( $i === 0 || $o['lazy'] !== '1' ) ? 'eager' : 'lazy',
				'fetchpriority' => $i === 0 ? 'high' : 'auto',
				'sizes' => '100vw',
			) );
		}
		$out .= '<figure class="rhs__slide' . ( $i === 0 ? ' is-active' : '' ) . '">' . $img . '<figcaption>' . esc_html( $caps[ $i % 5 ] ) . '</figcaption></figure>';
	}
	return $out . '</div></section>';
}
add_filter( 'render_block', function ( $html, $block ) {
	if ( $block['blockName'] === 'core/pattern' && ( $block['attrs']['slug'] ?? '' ) === 'riverside-health/home' ) {
		return rhs_html() . $html;
	}
	return $html;
}, 10, 2 );
add_action( 'admin_menu', function () {
	add_options_page( 'Home Slider', 'Home Slider', 'manage_options', 'rhs', 'rhs_page' );
} );
function rhs_page() {
	if ( isset( $_POST['rhs_nonce'] ) && wp_verify_nonce( $_POST['rhs_nonce'], 'rhs' ) ) {
		update_option( 'rhs_options', array(
			'size' => $_POST['size'] === 'large' ? 'large' : 'full',
			'lazy' => isset( $_POST['lazy'] ) ? '1' : '0',
			'scripts' => $_POST['scripts'] === 'footer' ? 'footer' : 'header',
		) );
		echo '<div class="notice notice-success"><p>Settings saved.</p></div>';
	}
	$o = rhs_opts(); ?>
	<div class="wrap"><h1>Home Slider settings</h1>
	<form method="post"><?php wp_nonce_field( 'rhs', 'rhs_nonce' ); ?>
	<table class="form-table">
	<tr><th>Slide image size</th><td><select name="size" id="rhs-size">
		<option value="full" <?php selected( $o['size'], 'full' ); ?>>Original upload (full size)</option>
		<option value="large" <?php selected( $o['size'], 'large' ); ?>>Large (resized by WordPress, responsive)</option></select></td></tr>
	<tr><th>Lazy-load</th><td><label><input type="checkbox" name="lazy" id="rhs-lazy" <?php checked( $o['lazy'], '1' ); ?>> Load only the first slide straight away, the others when needed</label></td></tr>
	<tr><th>Load scripts</th><td><select name="scripts" id="rhs-scripts">
		<option value="header" <?php selected( $o['scripts'], 'header' ); ?>>In the header (before the page shows)</option>
		<option value="footer" <?php selected( $o['scripts'], 'footer' ); ?>>In the footer, deferred (minified)</option></select></td></tr>
	</table><?php submit_button(); ?></form></div>
<?php }
