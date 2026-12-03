export default function ProjectPreview({ variant }) {
  if (variant === 'figma') {
    return <div className="preview-stage preview-figma">
      <img src="/images/rocki-studio-figma-thumbnail.png" alt="" />
      <span>ROCKI STUDIO · FIGMA DESIGN</span>
    </div>
  }

  if (variant === 'fashion') {
    return <div className="preview-stage preview-fashion" aria-hidden="true">
      <div className="fashion-phone">
        <div className="phone-top"><span>9:41</span><span>•••</span></div>
        <div className="fashion-brand">FORME<span>.</span><small>NEW SEASON / 26</small></div>
        <div className="fashion-hero"><span>THE<br />EVERYDAY<br /><i>EDIT</i></span><b>SPRING / SUMMER</b></div>
        <div className="fashion-products">
          <div className="fashion-product fashion-product-one"><span>01</span></div>
          <div className="fashion-product fashion-product-two"><span>02</span></div>
        </div>
        <div className="fashion-bottom"><span>DISCOVER</span><span>COLLECTION</span><span>BAG · 02</span></div>
      </div>
    </div>
  }

  if (variant === 'hotel') {
    return <div className="preview-stage preview-hotel" aria-hidden="true">
      <div className="hotel-window">
        <div className="window-bar"><span /><span /><span /><b>STAY / FIND</b></div>
        <div className="hotel-nav"><b>somewhere<span>.</span></b><small>STAYS&nbsp;&nbsp;&nbsp; EXPERIENCES&nbsp;&nbsp;&nbsp; JOURNAL</small><span className="hotel-avatar">MD</span></div>
        <div className="hotel-heading"><span>YOUR NEXT STAY, CONSIDERED</span><b>Find your<br /><i>somewhere.</i></b></div>
        <div className="hotel-search"><span>DESTINATION<strong>Siem Reap, Cambodia</strong></span><span>CHECK IN<strong>12 — 16 Jun</strong></span><span>GUESTS<strong>2 guests</strong></span><b>SEARCH ↗</b></div>
        <div className="hotel-result">
          <div className="hotel-photo"><span>01 / 06</span></div>
          <div><small>OLD TOWN · SIEM REAP</small><b>Maison Wat Bo</b><span>Quiet courtyard · Breakfast included</span></div>
          <div className="hotel-price"><small>FROM</small><b>$84 <i>/ night</i></b><span>VIEW STAY ↗</span></div>
        </div>
      </div>
    </div>
  }

  return <div className="preview-stage preview-pos" aria-hidden="true">
    <div className="pos-window">
      <div className="pos-sidebar"><b>FIELD<span>.</span></b><small>WORKSPACE</small><span className="pos-nav-active">◫ &nbsp; Overview</span><span>▤ &nbsp; Products</span><span>↗ &nbsp; Transactions</span><span>♙ &nbsp; Customers</span><div className="pos-user"><i>MD</i><span>Store manager<small>My workspace</small></span></div></div>
      <div className="pos-main">
        <div className="pos-top"><span>CONCEPT UI · SAMPLE CONTENT</span><b>Search anything... &nbsp; ⌕</b></div>
        <div className="pos-welcome"><div><small>YOUR STORE AT A GLANCE</small><b>Good morning, Meas.</b><span>Here’s what’s happening today.</span></div><button>＋ &nbsp; New sale</button></div>
        <div className="pos-stats"><div><small>TODAY'S SALES</small><b>—</b><span>Example summary</span></div><div><small>ORDERS</small><b>—</b><span>Example summary</span></div><div><small>LOW STOCK</small><b>—</b><span>Example summary</span></div></div>
        <div className="pos-bottom"><div><small>RECENT ACTIVITY</small><span>Everyday Tote <i>Completed</i><b>$48.00</b></span><span>Linen Shirt <i>In progress</i><b>$72.00</b></span></div><div className="pos-chart"><small>SALES THIS WEEK</small><div><i /><i /><i /><i /><i /><i /><i /></div><span>M&nbsp;&nbsp; T&nbsp;&nbsp; W&nbsp;&nbsp; T&nbsp;&nbsp; F&nbsp;&nbsp; S&nbsp;&nbsp; S</span></div></div>
      </div>
    </div>
  </div>
}
