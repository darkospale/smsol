/**
 * @file
 * Searchwithoptionlist behaviors.
 */
(function ($, Drupal, document,drupalSettings) {

  'use strict';

  Drupal.behaviors.searchwithoptionlistSearchwithoptionlist = {
    attach(context, settings) {
      if (context === document) {
        let solSetting = drupalSettings.searchwithoptionlist.solSettings;
        let solArr = solSetting.split(',');
       solArr.forEach(function (element, index) {
          $(element).attr("multiple", "multiple");
          $(element).searchableOptionList();
     });
      }
    }
  };

}(jQuery,Drupal, document,drupalSettings));
