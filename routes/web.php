<?php

//Route::livewire('/', 'pages::users.index');
Route::livewire('/', 'pages::auth.login')->name('login');

Route::livewire('/post/create', 'pages::admin.client.idx');
