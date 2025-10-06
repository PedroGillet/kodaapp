<?php

function __loadTemplate($sectionPath, $ACFFields, $ACFGroupName)
{
  if (isset($ACFFields[$ACFGroupName]) && isset($ACFFields[$ACFGroupName]['show']) && $ACFFields[$ACFGroupName]['show'] === true) {
    $content = $ACFFields[$ACFGroupName]['content'];
    require __DIR__ . "/sections/$sectionPath/index.php";
  } else {
    // this section can't load
  }
}
