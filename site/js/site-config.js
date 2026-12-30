// Display ad unit codes live in build/build.py (AD_UNITS), which writes them into the pages.
window.SITE_CONFIG = {
  gamNetworkCode: "23371784599",                      // Google Ad Manager
  gamDisplayUnits: {                                  // ad position: ad unit code in Ad Manager
    bfg_top: "fundzento.com_d1",
    bfg_quiz_start: "fundzento.com_d2",
    bfg_result: "fundzento.com_d2",
    bfg_quiz_home: "fundzento.com_d3",
    bfg_content: "fundzento.com_d3"
  },
  gamRewardedUnit: "fundzento.com_reward",
  gamInterstitialUnit: "fundzento.com_inter",
  gamGameInterstitialUnit: "fundzento.com_inter",
  analyticsId: "",     // "G-XXXXXXXXXX"
  googleAdsId: "",     // "AW-XXXXXXXXXXX"
  rewardCoins: 5       // coins given for a watched rewarded ad
};
