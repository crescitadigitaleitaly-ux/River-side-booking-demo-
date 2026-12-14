<?php
// LAB ONLY: stand-in for a slow external social-media API (answers after ~2.5 s).
usleep( 2500000 );
header( 'Content-Type: application/json' );
$posts = array();
$t = array( 'Our new waiting room is open', 'Flu shot clinic this Saturday', 'Meet Dr. Romano, family dentist', 'Tips for a healthy winter', 'Kids corner is ready', 'Thank you for 5 years together' );
foreach ( $t as $i => $x ) $posts[] = array( 'text' => $x, 'img' => 'svc-' . array( 'primary','vaccines','dental','heart','pediatrics','lab' )[ $i ] . '-480.webp' );
echo json_encode( array( 'posts' => $posts ) );
