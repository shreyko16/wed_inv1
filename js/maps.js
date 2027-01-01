const venueAssets = new URL('../assets/venue/', document.currentScript.src)
const venuePhoto = new URL('madhav.webp', venueAssets).href
const venueMap = new URL('nerul.svg', venueAssets).href
actions.venuePhoto = () => {
  popup(`<img class="venue-full" src="${venuePhoto}" alt="Illuminated entrance and staircase of Madhav Banquet Hall">`)
  dialog.scrollTop = 0
}
$('#map').innerHTML = `
<div class="venue-pair">
  <button class="venue-media" data-action="venuePhoto" aria-label="Enlarge the photograph of Madhav Banquet">
    <img loading="lazy" src="${venuePhoto}" width="1122" height="1402" alt="Madhav Banquet Hall entrance">
    <span>View entrance photo</span>
  </button>
  <figure>
    <a class="venue-media" href="${V.maps}" target="_blank" rel="noopener">
      <img loading="lazy" src="${venueMap}" width="800" height="560" alt="Madhav Banquet near Haware Mall in Nerul East">
      <span>Open map in Google Maps ↗</span>
    </a>
    <figcaption><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a></figcaption>
  </figure>
</div>`+
row(link('Open Google Maps',V.maps,'primary'),directions,link('Apple Maps','https://maps.apple.com/?ll='+V.pin+'&q='+encodeURIComponent(V.name)),button('Copy address','copy:address'),button('Share location','share:map'),link('Book a cab','https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]='+V.pin.split(',')[0]+'&dropoff[longitude]='+V.pin.split(',')[1]+'&dropoff[nickname]='+encodeURIComponent(V.name))) +
'<p id="cab-note" lang="hi-Latn" style="font-size:17px;margin:12px auto 0;text-wrap:balance"><em>Shaadi mein zaroor aana, par cab ka bill khud se bhar dena! 😉</em></p>'
$('#map a[href*="m.uber.com"]').setAttribute('aria-describedby', 'cab-note')
