(function(){
'use strict';
if(document.getElementById('ci-article-tool-cta'))return;
const slug=(location.pathname.match(/\/articles\/([^/]+)\/?$/)||[])[1]||'';
const rules=[
{re:/(rent-vs-buy|rent-vs-own|rent-buy)/,tool:'rentbuy',title:'Try the Rent vs Buy Calculator',copy:'Compare renting with buying using your property price, rent, loan costs and investment assumptions.',button:'Compare rent vs buy'},
{re:/(home-loan|mortgage|car-loan|personal-loan|education-loan|loan-emi|loan-repayment|loan-prepayment|auto-loan|student-loan|refinance|fixed-vs-arm|fixed-vs-tracker)/,tool:'emi',title:'Try the Loan EMI Calculator',copy:'Estimate repayments, interest costs and the impact of extra payments.',button:'Calculate loan EMI'},
{re:/(salary|ctc|gross-net|income-tax|tax-bracket|tax-bands|tax-regime|tax-withholding|estimated-quarterly-tax|side-hustle-tax|state-income-tax|payslip|pay-slip|/),tool:'salary',title:'Try the In-Hand Salary Calculator',copy:'Estimate take-home pay after relevant deductions and taxes.',button:'Calculate take-home pay'},
{re:/(swp|withdrawal|pension-drawdown|dividend-income)/,tool:'swp',title:'Try the SWP Withdrawal Calculator',copy:'Explore how long a portfolio may support regular withdrawals under different return and inflation assumptions.',button:'Plan regular withdrawals'},
{re:/(annuity|social-security|retirement-corpus|retirement-savings|retirement-healthcare|retirement-number|fire-number|fire-retirement|kiwisaver|superannuation|workplace-pension|sipp|401k|ira|epf|nps-vs-epf|ppf-vs)/,tool:'fire',title:'Try the Retirement & FIRE Calculator',copy:'Estimate a retirement target using spending, inflation and your time horizon.',button:'Plan retirement'},
{re:/(budget|emergency-fund|financial-plan|finances-after-marriage|financial-planning|financial-freedom|money-management|saving-goal|automate-savings)/,tool:'score',title:'Check your Financial Freedom Score',copy:'Get a structured snapshot of your financial habits, resilience and progress.',button:'Check my score'},
{re:/(sip|lump-sum|lumpsum|compounding|invest|mutual-fund|index-fund|etf|equity-vs-debt|bond|treasury|t-bill|dollar-cost|asset-allocation|dividend-investing|portfolio|rebalancing|gold-investing|stock-market|elss|expense-ratio)/,tool:'sip',title:'Try the Investment & SIP Calculator',copy:'Project regular contributions, potential growth and inflation-adjusted outcomes.',button:'Calculate investment growth'}
];
const match=rules.find(rule=>rule.re.test(slug));
const choice=match||{tool:'sip',title:'Explore our Investment Calculators',copy:'Model contributions, potential growth and inflation-adjusted outcomes with your own assumptions.',button:'Try investment calculators'};
const score=choice.tool==='score';
const href=score?'/financial-freedom/':'/?tool='+encodeURIComponent(choice.tool)+'&currencyStep=1';
const style=document.createElement('style');style.id='ci-article-tool-cta-style';
style.textContent=[
'#ci-article-tool-cta{width:100%;max-width:820px;margin:0 auto 22px;padding:17px 20px;display:flex;align-items:center;justify-content:space-between;gap:18px;border:1px solid #dbe6f5;border-radius:17px;background:linear-gradient(112deg,#fff 0%,#f2f7ff 58%,#f2faf7 100%);box-shadow:0 8px 24px rgba(25,55,95,.07),inset 0 1px 0 #fff;position:relative;z-index:1;min-width:0}',
'#ci-article-tool-cta .ci-article-cta-copy{min-width:0}',
'#ci-article-tool-cta .ci-article-cta-eyebrow{display:block;margin:0 0 4px;color:#2563a9;font-size:10px;font-weight:900;letter-spacing:1.35px;text-transform:uppercase;line-height:1.4}',
'#ci-article-tool-cta .ci-article-cta-title{margin:0;color:#14233b;font-size:17px;font-weight:900;letter-spacing:-.35px;line-height:1.3}',
'#ci-article-tool-cta .ci-article-cta-desc{margin:5px 0 0;color:#607086;font-size:13px;line-height:1.5}',
'#ci-article-tool-cta .ci-article-cta-link{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:10px 15px;border:1px solid #2458bf;border-radius:11px;background:linear-gradient(135deg,#2e6be0,#2455bd);color:#fff!important;font-size:12px;font-weight:850;line-height:1.25;text-align:center;text-decoration:none!important;box-shadow:0 5px 13px rgba(37,99,235,.18);transition:transform .18s ease,box-shadow .18s ease}',
'#ci-article-tool-cta .ci-article-cta-link:hover{transform:translateY(-2px);box-shadow:0 8px 17px rgba(37,99,235,.22)}',
'#ci-article-tool-cta .ci-article-cta-link:focus-visible{outline:3px solid rgba(37,99,235,.3);outline-offset:3px}',
'@media(max-width:620px){#ci-article-tool-cta{margin:0 auto 18px;padding:15px 14px;gap:12px;border-radius:15px;align-items:stretch;flex-direction:column}#ci-article-tool-cta .ci-article-cta-title{font-size:16px}#ci-article-tool-cta .ci-article-cta-desc{font-size:12px;line-height:1.5}#ci-article-tool-cta .ci-article-cta-link{width:100%;min-height:44px;font-size:13px}}',
'@media(prefers-reduced-motion:reduce){#ci-article-tool-cta .ci-article-cta-link{transition:none}}'
].join('');
document.head.appendChild(style);
const card=document.createElement('aside');card.id='ci-article-tool-cta';card.setAttribute('aria-label','Related financial calculator');
card.innerHTML='<div class="ci-article-cta-copy"><span class="ci-article-cta-eyebrow"></span><h2 class="ci-article-cta-title"></h2><p class="ci-article-cta-desc"></p></div><a class="ci-article-cta-link"></a>';
card.querySelector('.ci-article-cta-eyebrow').textContent=score?'Build a clearer money plan':'Put this guide into practice';
card.querySelector('.ci-article-cta-title').textContent=choice.title;
card.querySelector('.ci-article-cta-desc').textContent=choice.copy;
const link=card.querySelector('.ci-article-cta-link');link.href=href;link.textContent=choice.button+' →';
const hero=document.querySelector('.shell > header.hero');
const top=document.querySelector('.shell > .top');
if(hero)hero.parentNode.insertBefore(card,hero);else if(top)top.parentNode.insertBefore(card,top.nextSibling);
})();