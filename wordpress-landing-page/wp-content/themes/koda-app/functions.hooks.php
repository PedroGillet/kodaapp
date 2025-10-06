<?php

function _image($relativePath)
{
  return get_template_directory_uri() . '/assets/images/' . $relativePath;
}


function getSlugFromTitle($string)
{
  // Convert the string to lowercase.
  $slug = strtolower($string);

  // Transliterate special characters to their ASCII equivalent and remove others.
  // The '//TRANSLIT' option attempts to transliterate characters,
  // and '//IGNORE' would simply discard them.
  $slug = iconv('UTF-8', 'ASCII//TRANSLIT', $slug);

  // Replace all non-alphanumeric characters (except hyphens) with a hyphen.
  // The character class `[^a-z0-9\-]` matches anything that is NOT a lowercase letter,
  // a digit, or a hyphen.
  $slug = preg_replace('/[^a-z0-9\s-]/', '-', $slug);

  // Replace all spaces with a single hyphen.
  $slug = preg_replace('/\s+/', '-', $slug);

  // Replace multiple consecutive hyphens with a single hyphen.
  $slug = preg_replace('/-+/', '-', $slug);

  // Trim any hyphens from the beginning and end of the string.
  $slug = trim($slug, '-');

  return $slug;
}
