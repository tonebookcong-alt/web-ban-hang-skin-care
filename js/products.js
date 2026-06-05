const FB_LINK = 'https://www.facebook.com/profile.php?id=61573344248754';
const products = [
  {id:1,name:'Serum Trị Mụn Thảo Dược',cat:'Chăm sóc da',img:'../images/products/serumtrimunthaoduoc.png',price:350000,old:420000,badge:'Bán chạy #1',desc:'Chiết xuất tràm trà, rau má giúp giảm mụn, mờ thâm hiệu quả sau 2 tuần sử dụng.',volume:'30ml',ingredients:'Chiết xuất tràm trà, rau má, nghệ vàng, vitamin E, nước tinh khiết',usage:'Thoa 2-3 giọt lên vùng da mụn sau bước toner, sáng và tối.',skin:'Da mụn, da dầu, da hỗn hợp'},
  {id:2,name:'Nước Tẩy Trang Hoa Cúc',cat:'Làm sạch',img:'../images/products/nuoctaytranghoacuc.png',price:280000,old:330000,badge:'Mới',desc:'Làm sạch sâu nhẹ nhàng, không gây khô da. Chiết xuất hoa cúc La Mã dịu nhẹ.',volume:'200ml',ingredients:'Chiết xuất hoa cúc La Mã, nha đam, glycerin thực vật, nước hoa hồng',usage:'Thấm vào bông cotton, lau nhẹ nhàng từ trong ra ngoài.',skin:'Mọi loại da, đặc biệt da nhạy cảm'},
  {id:3,name:'Mặt Nạ Bột Thảo Dược',cat:'Mặt nạ',img:'../images/products/matnabotthaoduoc.png',price:199000,old:250000,badge:'',desc:'Bột nghệ, đậu đỏ, bột yến mạch giúp dưỡng trắng, se khít lỗ chân lông tự nhiên.',volume:'100g',ingredients:'Bột nghệ vàng, bột đậu đỏ, bột yến mạch, bột cam thảo, bột trà xanh',usage:'Pha 1 thìa bột với sữa chua/mật ong, thoa đều lên mặt, để 15-20 phút.',skin:'Mọi loại da'},
  {id:4,name:'Dầu Gội Thảo Dược Bồ Kết',cat:'Chăm sóc tóc',img:'../images/products/daugoithaoducoboket.png',price:320000,old:380000,badge:'Hot',desc:'Chiết xuất bồ kết, hương nhu giúp tóc chắc khỏe, giảm gãy rụng.',volume:'300ml',ingredients:'Chiết xuất bồ kết, hương nhu, sả chanh, dầu dừa, vitamin B5',usage:'Làm ướt tóc, massage da đầu 2-3 phút, xả sạch.',skin:'Mọi loại tóc'},
  {id:5,name:'Kem Dưỡng Ẩm Trà Xanh',cat:'Chăm sóc da',img:'../images/products/kemduongamtraxanh.png',price:299000,old:360000,badge:'Bán chạy',desc:'Cấp ẩm 24h, kiềm dầu nhẹ nhàng. Chiết xuất trà xanh Thái Nguyên nguyên chất.',volume:'50ml',ingredients:'Chiết xuất trà xanh, hyaluronic acid thực vật, vitamin E, bơ hạt mỡ',usage:'Thoa đều lên mặt và cổ sau bước serum, sáng và tối.',skin:'Da dầu, da hỗn hợp'},
  {id:6,name:'Dầu Xả Dưỡng Tóc Mềm Mượt',cat:'Chăm sóc tóc',img:'../images/products/dauxaduongtocmemmuot.png',price:290000,old:350000,badge:'',desc:'Tinh dầu dừa, vitamin E giúp tóc suôn mượt, giảm xơ rối hiệu quả.',volume:'300ml',ingredients:'Dầu dừa nguyên chất, vitamin E, keratin thực vật, tinh dầu bưởi',usage:'Sau gội, thoa từ giữa đến ngọn tóc, để 3-5 phút rồi xả sạch.',skin:'Tóc khô, xơ rối, hư tổn'},
  {id:7,name:'Tinh Dầu Dưỡng Tóc Argan',cat:'Chăm sóc tóc',img:'../images/products/tinhđauuongtocargan.png',price:380000,old:450000,badge:'Mới',desc:'Dầu Argan nguyên chất, phục hồi tóc hư tổn, bóng mượt tự nhiên.',volume:'50ml',ingredients:'Dầu Argan nguyên chất, vitamin E, tinh dầu hoa hồng',usage:'Nhỏ 2-3 giọt vào lòng bàn tay, vuốt nhẹ lên tóc ẩm hoặc khô.',skin:'Mọi loại tóc'},
  {id:8,name:'Sữa Tắm Thảo Dược Lavender',cat:'Chăm sóc body',img:'../images/products/suatamthaoduoclavender.png',price:250000,old:300000,badge:'',desc:'Tinh dầu oải hương giúp thư giãn, dưỡng da mịn màng sau mỗi lần tắm.',volume:'500ml',ingredients:'Tinh dầu lavender, nha đam, glycerin thực vật, chiết xuất hoa cúc',usage:'Lấy lượng vừa đủ, tạo bọt và massage toàn thân, rửa sạch.',skin:'Mọi loại da'},
  {id:9,name:'Tẩy Tế Bào Chết Coffee Scrub',cat:'Chăm sóc body',img:'../images/products/taytebaochetCoffeeScrub.png',price:220000,old:280000,badge:'Hot',desc:'Bột cà phê nguyên chất kết hợp dầu dừa, loại bỏ da chết nhẹ nhàng.',volume:'200g',ingredients:'Bột cà phê Buôn Ma Thuột, dầu dừa, đường nâu, vitamin E, tinh dầu bạc hà',usage:'Thoa lên da ẩm, massage tròn 3-5 phút, xả sạch.',skin:'Mọi loại da'},
  {id:10,name:'Kem Dưỡng Thể Bơ Hạt Mỡ',cat:'Chăm sóc body',img:'../images/products/kemduongthebohatmo.png',price:270000,old:330000,badge:'',desc:'Bơ hạt mỡ thiên nhiên cấp ẩm sâu, giúp da mịn màng suốt cả ngày.',volume:'200ml',ingredients:'Bơ hạt mỡ, dầu jojoba, vitamin E, chiết xuất hoa hồng',usage:'Thoa đều lên toàn thân sau khi tắm, massage nhẹ cho thẩm thấu.',skin:'Da khô, da thường'},
  {id:11,name:'Toner Hoa Hồng Cân Bằng',cat:'Chăm sóc da',img:'../images/products/tonehoahongcanbang.png',price:260000,old:310000,badge:'Mới',desc:'Nước hoa hồng Bulgaria nguyên chất giúp cân bằng pH, se khít lỗ chân lông.',volume:'150ml',ingredients:'Nước hoa hồng Bulgaria, niacinamide, hyaluronic acid, chiết xuất lô hội',usage:'Sau rửa mặt, thấm toner vào bông cotton và lau nhẹ lên mặt.',skin:'Mọi loại da'},
  {id:12,name:'Sữa Rửa Mặt Trà Xanh',cat:'Làm sạch',img:'../images/products/suaruamattraxanh.png',price:230000,old:280000,badge:'',desc:'Sữa rửa mặt dạng gel từ trà xanh Thái Nguyên, làm sạch sâu không gây khô.',volume:'150ml',ingredients:'Chiết xuất trà xanh, nha đam, glycerin, vitamin C, chiết xuất cam thảo',usage:'Tạo bọt với nước, massage mặt 60 giây rồi rửa sạch.',skin:'Da dầu, da hỗn hợp'},
  {id:13,name:'Serum Vitamin C Cam Tươi',cat:'Chăm sóc da',img:'../images/products/serumvitaminccamtuoi.png',price:390000,old:460000,badge:'Hot',desc:'Vitamin C từ cam tươi giúp sáng da, mờ thâm nám và chống lão hóa.',volume:'30ml',ingredients:'Vitamin C 15%, chiết xuất cam, acid hyaluronic, niacinamide, vitamin E',usage:'Thoa 3-4 giọt lên mặt sau toner vào buổi sáng.',skin:'Da xỉn màu, da lão hóa'},
  {id:14,name:'Kem Chống Nắng Thảo Dược SPF50',cat:'Chăm sóc da',img:'../images/products/kemchongnangthaoduocspf50.png',price:340000,old:400000,badge:'Bán chạy',desc:'Kem chống nắng vật lý từ khoáng chất tự nhiên, bảo vệ da khỏi UVA/UVB.',volume:'50ml',ingredients:'Zinc oxide, titanium dioxide, chiết xuất trà xanh, vitamin E, nha đam',usage:'Thoa đều lên mặt và cổ 15 phút trước khi ra nắng.',skin:'Mọi loại da'},
  {id:15,name:'Mặt Nạ Ngủ Hoa Hồng',cat:'Mặt nạ',img:'../images/products/matnanguhoahong.png',price:310000,old:370000,badge:'Mới',desc:'Mặt nạ ngủ overnight từ nước hoa hồng, cấp ẩm và phục hồi da qua đêm.',volume:'80ml',ingredients:'Nước hoa hồng, hyaluronic acid, collagen thực vật, vitamin B5, squalane',usage:'Thoa lớp mỏng lên mặt trước khi ngủ, rửa sạch vào sáng hôm sau.',skin:'Da khô, da thiếu ẩm'},
  {id:16,name:'Xịt Khoáng Trà Xanh',cat:'Chăm sóc da',img:'../images/products/xitkhoangtraxanh.png',price:180000,old:220000,badge:'',desc:'Xịt khoáng làm dịu da tức thì, cấp ẩm nhanh mọi lúc mọi nơi.',volume:'100ml',ingredients:'Nước khoáng thiên nhiên, chiết xuất trà xanh, nha đam, panthenol',usage:'Xịt cách mặt 20cm, dùng bất cứ khi nào da khô.',skin:'Mọi loại da'},
  {id:17,name:'Dầu Tẩy Trang Olive',cat:'Làm sạch',img:'../images/products/dautaytrangolive.png',price:300000,old:360000,badge:'',desc:'Dầu olive nguyên chất hòa tan makeup waterproof dễ dàng.',volume:'150ml',ingredients:'Dầu olive extra virgin, dầu jojoba, vitamin E, chiết xuất hoa cúc',usage:'Thoa lên mặt khô, massage 1-2 phút, thêm nước nhũ hóa rồi rửa sạch.',skin:'Mọi loại da'},
  {id:18,name:'Kem Mắt Chống Thâm Quầng',cat:'Chăm sóc da',img:'../images/products/kemamtchongthamquang.png',price:350000,old:420000,badge:'Mới',desc:'Kem mắt chuyên biệt giúp giảm thâm quầng, bọng mắt và nếp nhăn vùng mắt.',volume:'15ml',ingredients:'Caffeine, vitamin K, peptide thực vật, dầu hạnh nhân, retinol thực vật',usage:'Chấm lượng nhỏ quanh vùng mắt, vỗ nhẹ bằng ngón áp út sáng và tối.',skin:'Mọi loại da'},
  {id:19,name:'Son Dưỡng Môi Mật Ong',cat:'Chăm sóc da',img:'../images/products/sonduongmoimatong.png',price:150000,old:190000,badge:'',desc:'Son dưỡng môi từ mật ong rừng và bơ cacao, giữ môi mềm mịn cả ngày.',volume:'5g',ingredients:'Mật ong rừng, bơ cacao, sáp ong, vitamin E, dầu dừa',usage:'Thoa lên môi bất cứ khi nào cần.',skin:'Mọi loại da'},
  {id:20,name:'Bộ Skincare Mini Lá Lành',cat:'Set quà tặng',img:'../images/products/boskincareminilalanh.png',price:599000,old:780000,badge:'Best Deal',desc:'Bộ 4 sản phẩm mini: Sữa rửa mặt + Toner + Serum + Kem dưỡng.',volume:'4 x 30ml',ingredients:'Đầy đủ thành phần thiên nhiên của từng sản phẩm trong bộ',usage:'Sử dụng theo thứ tự: Sữa rửa mặt → Toner → Serum → Kem dưỡng.',skin:'Mọi loại da'}
];

function formatPrice(p){return p.toLocaleString('vi-VN')+'₫';}

function renderProducts(filter='all'){
  const grid=document.getElementById('productsGrid');
  const filtered=filter==='all'?products:products.filter(p=>p.cat===filter);
  grid.innerHTML=filtered.map(p=>`
    <div class="product-card animate-in visible" onclick="openModal(${p.id})" style="cursor:pointer">
      ${p.badge?`<span class="badge">${p.badge}</span>`:''}
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <div class="product-info">
        <span class="category">${p.cat}</span>
        <h3>${p.name}</h3>
        <div class="price">${formatPrice(p.price)} <span class="old">${formatPrice(p.old)}</span></div>
      </div>
    </div>`).join('');
}

function openModal(id){
  const p=products.find(x=>x.id===id);
  if(!p)return;
  const discount=Math.round((1-p.price/p.old)*100);
  document.getElementById('modalBody').innerHTML=`
    <div class="modal-grid">
      <div class="modal-img"><img src="${p.img}" alt="${p.name}"></div>
      <div class="modal-info">
        <span class="category">${p.cat}</span>
        <h2>${p.name}</h2>
        <div class="modal-price">
          <span class="sale">${formatPrice(p.price)}</span>
          <span class="original">${formatPrice(p.old)}</span>
          <span class="discount">-${discount}%</span>
        </div>
        <p class="modal-desc">${p.desc}</p>
        <div class="modal-details">
          <div class="detail-row"><span class="label">📦 Dung tích:</span><span>${p.volume}</span></div>
          <div class="detail-row"><span class="label">🌿 Thành phần:</span><span>${p.ingredients}</span></div>
          <div class="detail-row"><span class="label">📋 Cách dùng:</span><span>${p.usage}</span></div>
          <div class="detail-row"><span class="label">💚 Phù hợp:</span><span>${p.skin}</span></div>
        </div>
        <div class="modal-actions">
          <a href="${FB_LINK}" target="_blank" class="btn btn-primary" style="flex:1;justify-content:center;">🛒 Mua ngay qua Facebook</a>
          <button onclick="closeModal()" class="btn btn-outline">Đóng</button>
        </div>
      </div>
    </div>`;
  document.getElementById('productModal').classList.add('active');
  document.body.style.overflow='hidden';
}

function closeModal(){
  document.getElementById('productModal').classList.remove('active');
  document.body.style.overflow='';
}

document.addEventListener('DOMContentLoaded',()=>{
  renderProducts();
  document.getElementById('productModal').addEventListener('click',e=>{
    if(e.target.id==='productModal')closeModal();
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
});
