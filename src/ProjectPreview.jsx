export default function ProjectPreview({ variant, image, label }) {
  if (variant === 'api') {
    return <div className="preview-stage preview-api" aria-label={label}>
      <div className="api-window">
        <div className="api-window-bar"><i /><i /><i /><span>API WORKFLOW · SAMPLE</span></div>
        <div className="api-heading"><span>PRODUCT SERVICE</span><strong>Store API</strong><small>Manage catalog data and protected routes.</small></div>
        <div className="api-route"><b>GET</b><span>/api/products</span><small>List products</small></div>
        <div className="api-route"><b>POST</b><span>/api/products</span><small>Create a product</small></div>
        <div className="api-route"><b>PUT</b><span>/api/products/{'{id}'}</span><small>Update a product</small></div>
        <div className="api-route"><b>JWT</b><span>Authorization</span><small>Protected endpoints</small></div>
      </div>
    </div>
  }

  if (variant === 'shop') {
    return <div className="preview-stage preview-shop" aria-label={label}>
      <div className="shop-window">
        <div className="shop-nav"><b>Clothe<span>Shop</span></b><small>HOME&nbsp;&nbsp; COLLECTIONS&nbsp;&nbsp; ABOUT</small><span>⌕ &nbsp; ♙ &nbsp; BAG</span></div>
        <div className="shop-hero"><span>NEW SEASON · 2025</span><strong>Find your<br /><i>everyday style.</i></strong><small>Explore the latest collection.</small><b>SHOP COLLECTION ↗</b></div>
        <div className="shop-products"><span>NEW ARRIVALS</span><div><i /><i /><i /></div><small>KNITWEAR&nbsp;&nbsp;&nbsp; ESSENTIALS&nbsp;&nbsp;&nbsp; EDIT</small></div>
      </div>
    </div>
  }

  if (variant === 'recipe') {
    return <div className="preview-stage preview-recipe" aria-label={label}>
      <div className="recipe-window">
        <div className="recipe-nav"><b>Recipe<span>Book</span></b><small>RECIPES&nbsp;&nbsp; INGREDIENTS&nbsp;&nbsp; CATEGORIES</small></div>
        <div className="recipe-tools"><span>Search recipes or ingredients...</span><b>+ New recipe</b></div>
        <div className="recipe-title"><small>YOUR COLLECTION</small><strong>Find something<br /><i>good to make.</i></strong></div>
        <div className="recipe-cards"><div><i>🍲</i><b>Weeknight noodles</b><small>25 min · 4 servings</small></div><div><i>🥗</i><b>Garden salad</b><small>15 min · 2 servings</small></div></div>
      </div>
    </div>
  }

  if (variant === 'creative') {
    if (image) {
      return <div className="preview-stage preview-creative-image" aria-label={label}>
        <img src={image} alt={label} />
        <span>ZANDO CAMBODIA · PUBLISHED VIDEO</span>
      </div>
    }

    return <div className="preview-stage preview-creative" aria-label={label}>
      <div className="creative-poster">
        <span className="creative-poster-kicker">ZANDO CAMBODIA · SOCIAL CONTENT</span>
        <div className="creative-poster-shapes"><i /><i /><i /></div>
        <strong>STYLE<br /><em>in motion.</em></strong>
        <span className="creative-poster-caption">CONCEPTS · STYLING · STORYTELLING</span>
      </div>
      <span className="creative-side-note">CONTENT<br />CREATION<br />2026</span>
    </div>
  }

  if (variant === 'student') {
    return <div className="preview-stage preview-student" aria-label={label}>
      <div className="student-phone student-phone-left">
        <div className="student-status"><span>9:41</span><span>•••</span></div>
        <span className="student-greeting">GOOD MORNING</span>
        <strong>Plan your day.</strong>
        <div className="student-progress"><b>72%</b><span>Today's progress</span></div>
        <div className="student-task"><i /><span><b>Review notes</b><small>2:00 PM · Study</small></span></div>
        <div className="student-task"><i /><span><b>Team meeting</b><small>4:30 PM · Project</small></span></div>
      </div>
      <div className="student-phone student-phone-right">
        <div className="student-status"><span>9:41</span><span>•••</span></div>
        <span className="student-greeting">MY STUDIES</span>
        <strong>Keep the streak.</strong>
        <div className="student-week"><span>M</span><span>T</span><span className="active">W</span><span>T</span><span>F</span></div>
        <div className="student-class"><small>NEXT CLASS</small><b>UX Fundamentals</b><span>10:30 AM · Room 204</span></div>
      </div>
      <span className="student-preview-label">{label}</span>
    </div>
  }

  if (variant === 'figma') {
    return <div className="preview-stage preview-figma">
      <img src={image} alt="" />
      <span>{label}</span>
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
