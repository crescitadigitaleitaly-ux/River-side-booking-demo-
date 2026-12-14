<?php
/**
 * Plugin Name: Social Feed (lab)
 * Description: LAB ONLY. Stand-in for a typical "latest social posts" plugin that calls an external service, used to reproduce a slow WordPress site. Not a real product.
 * Version: 1.8.2
 */
if ( ! defined( 'ABSPATH' ) ) exit;
function rsf_get_posts() {
	$cache = get_option( 'rsf_cache_minutes', '0' );
	if ( $cache !== '0' ) {
		$c = get_transient( 'rsf_feed' );
		if ( $c !== false ) return $c;
	}
	$r = wp_remote_get( 'https://api.socialfeed.example/feed.php', array( 'timeout' => 8 ) );
	$posts = is_wp_error( $r ) ? array() : ( json_decode( wp_remote_retrieve_body( $r ), true )['posts'] ?? array() );
	if ( $cache !== '0' && $posts ) set_transient( 'rsf_feed', $posts, (int) $cache * MINUTE_IN_SECONDS );
	return $posts;
}
function rsf_html() {
	$posts = rsf_get_posts();
	if ( ! $posts ) return '';
	$base = get_theme_file_uri( 'assets/images/' );
	$o = '<section class="rsf" style="background:#f3f8fb;padding:40px 0"><div class="rh-container"><h2 style="margin:0 0 18px">Latest from our social pages</h2><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px">';
	foreach ( $posts as $p ) $o .= '<figure style="margin:0;background:#fff;border-radius:10px;overflow:hidden"><img src="' . esc_url( $base . $p['img'] ) . '" alt="" loading="lazy" width="480" height="342" style="width:100%;height:auto;display:block"><figcaption style="padding:8px 10px;font-size:14px">' . esc_html( $p['text'] ) . '</figcaption></figure>';
	return $o . '</div></div></section>';
}
add_filter( 'render_block', function ( $html, $block ) {
	if ( $block['blockName'] === 'core/template-part' && ( $block['attrs']['slug'] ?? '' ) === 'footer' ) return rsf_html() . $html;
	return $html;
}, 10, 2 );
add_action( 'admin_menu', function () { add_options_page( 'Social Feed', 'Social Feed', 'manage_options', 'rsf', 'rsf_page' ); } );
function rsf_page() {
	if ( isset( $_POST['rsf_nonce'] ) && wp_verify_nonce( $_POST['rsf_nonce'], 'rsf' ) ) {
		update_option( 'rsf_cache_minutes', in_array( $_POST['cache'], array( '0', '60', '360' ), true ) ? $_POST['cache'] : '0' );
		delete_transient( 'rsf_feed' );
		echo '<div class="notice notice-success"><p>Settings saved.</p></div>';
	}
	$c = get_option( 'rsf_cache_minutes', '0' ); ?>
	<div class="wrap"><h1>Social Feed settings</h1><form method="post"><?php wp_nonce_field( 'rsf', 'rsf_nonce' ); ?>
	<table class="form-table"><tr><th>Feed source</th><td><code>api.socialfeed.example</code></td></tr>
	<tr><th>Keep a copy of the feed (cache)</th><td><select name="cache" id="rsf-cache">
	<option value="0" <?php selected( $c, '0' ); ?>>Off: ask the social network on every page view</option>
	<option value="60" <?php selected( $c, '60' ); ?>>1 hour</option>
	<option value="360" <?php selected( $c, '360' ); ?>>6 hours</option></select></td></tr></table>
	<?php submit_button(); ?></form></div>
<?php }
