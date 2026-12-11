const articles = [
 {id:"a1",category:"AI & Khoa học",date:"10.12.2026",read:"5 phút",mark:"AI",title:"Anthropic nâng mức cảnh báo về AI tự động nghiên cứu AI",summary:"Anthropic chuyển đánh giá rủi ro từ mức thấp sang chưa chắc chắn, khi năng lực tự động hóa một phần quy trình nghiên cứu AI tiến gần hơn tới ứng dụng thực tế.",body:["Anthropic cho biết họ đã cập nhật đánh giá rủi ro liên quan đến khả năng hệ thống AI tự động thúc đẩy nghiên cứu và phát triển AI. Điểm đáng chú ý không phải là tuyên bố AI đã tự cải tiến hoàn toàn, mà là mức độ bất định tăng lên khi một số quy trình có thể được mô hình thực hiện xuyên suốt và tạo ra kết quả dùng được trong môi trường sản xuất.","Về quản trị, điều này làm nổi bật nhu cầu đánh giá năng lực theo chuỗi công việc, thay vì chỉ đo hiệu suất ở từng tác vụ riêng lẻ. Với thiết kế và giáo dục, câu hỏi mới là cách phân định vai trò, trách nhiệm và khả năng kiểm chứng khi AI tham gia vào quá trình tạo tri thức.","Lưu ý: 'chưa chắc chắn' không đồng nghĩa thảm họa đã xảy ra hay chắc chắn sẽ xảy ra."],source:"https://www.anthropic.com/news/risk-report-updates",sourceName:"Anthropic — Risk report updates"},
 {id:"a2",category:"AI & Khoa học",date:"10.12.2026",read:"4 phút",mark:"BIO",title:"AlphaFold mở rộng bản đồ tương tác của kinase",summary:"Một bộ dữ liệu dự đoán quy mô lớn mở thêm góc nhìn về mạng lưới tín hiệu protein, tạo thêm giả thuyết cho nghiên cứu sinh học.",body:["Google DeepMind và EMBL-EBI giới thiệu bộ dữ liệu AlphaFold Kinome, mở rộng khả năng khảo sát các protein kinase và tương tác liên quan ở nhiều loài.","Giá trị trước mắt nằm ở việc giúp nhà nghiên cứu ưu tiên giả thuyết và xác định những tương tác đáng kiểm tra. Tuy nhiên, dự đoán cấu trúc hoặc tương tác không thay thế xác minh thực nghiệm.","Đây là ví dụ rõ về AI như hạ tầng khám phá khoa học: tăng tốc sàng lọc và định hướng câu hỏi, nhưng vẫn cần phương pháp thực nghiệm để xác nhận."],source:"https://deepmind.google/",sourceName:"Google DeepMind"},
 {id:"a3",category:"Thiết kế",date:"11.12.2026",read:"4 phút",mark:"DX",title:"Từ công cụ tạo ảnh đến workspace thiết kế có ngữ cảnh",summary:"Các workflow AI cho kiến trúc và thiết kế đang chú trọng tính nhất quán của hình học, bối cảnh và khả năng so sánh phương án.",body:["Một hướng phát triển đáng theo dõi là chuyển từ tạo ra hình ảnh đơn lẻ sang môi trường làm việc có khả năng duy trì bối cảnh dự án. Với kiến trúc, điều này có nghĩa là giữ ổn định hình học, vật liệu và quan hệ không gian qua nhiều vòng thử nghiệm.","Tác động thiết kế không chỉ nằm ở tốc độ dựng hình. Giá trị lớn hơn có thể đến từ khả năng so sánh phương án có kiểm soát, lưu vết quyết định và phối hợp giữa các thành viên trong nhóm.","Cần phân biệt các bài giới thiệu sản phẩm hoặc nội dung hợp tác thương mại với đánh giá độc lập về hiệu quả thực tế."],source:"https://www.archdaily.com/",sourceName:"ArchDaily"},
 {id:"a4",category:"Nghệ thuật",date:"11.12.2026",read:"3 phút",mark:"ART",title:"Dreamwork: ký ức tổ tiên trong ngôi nhà tương lai",summary:"Một triển lãm tại Museo Helga de Alvear đặt các thực hành nghệ thuật đương đại vào đối thoại với ký ức, di sản và viễn cảnh tương lai.",body:["Triển lãm Dreamwork: Ancestors Echo in the House of Tomorrow quy tụ hơn 200 tác phẩm của hơn 60 nghệ sĩ, khai mở cuộc đối thoại giữa ký ức tổ tiên và hình dung về tương lai.","Ở góc độ giám tuyển, cấu trúc này gợi ý một cách đọc di sản không đóng khung trong quá khứ: ký ức có thể là vật liệu để đặt lại câu hỏi về công nghệ, bản sắc và đời sống chung.","Khi nghiên cứu triển lãm, nên xem xét cả lựa chọn tác phẩm, kiến trúc trưng bày và cách thiết chế văn hóa định hình diễn ngôn."],source:"https://www.e-flux.com/",sourceName:"e-flux"},
 {id:"a5",category:"Giáo dục",date:"09.12.2026",read:"4 phút",mark:"EDU",title:"Các trường đại học thử nghiệm chuyển đổi dạy và học với AI",summary:"Một chương trình tài trợ mới hướng tới việc tích hợp AI vào trải nghiệm học tập, quản trị và phát triển năng lực của người học.",body:["Gates Foundation công bố 13 trường cao đẳng và đại học tham gia chương trình AI Transformation Learning Grants. Chương trình hướng tới thử nghiệm cách AI có thể hỗ trợ chuyển đổi hoạt động dạy, học và vận hành giáo dục.","Điểm cần theo dõi không chỉ là mức độ sử dụng công cụ, mà là chất lượng thiết kế sư phạm: người học có hiểu sâu hơn, phản biện tốt hơn và biết kiểm chứng đầu ra hay không?","Đánh giá hiệu quả nên dựa trên kết quả học tập, tính công bằng, quyền riêng tư và năng lực tự chủ của người học, thay vì chỉ đếm số lượt sử dụng AI."],source:"https://www.gatesfoundation.org/",sourceName:"Gates Foundation"},
 {id:"a6",category:"AI & Khoa học",date:"08.12.2026",read:"3 phút",mark:"NASA",title:"IMAP quan sát cấu trúc dạng sợi ở rìa nhật quyển",summary:"Dữ liệu ban đầu từ sứ mệnh IMAP gợi mở thêm manh mối về vùng biên nơi gió Mặt Trời tương tác với môi trường liên sao.",body:["NASA cho biết dữ liệu đầu tiên từ sứ mệnh IMAP ghi nhận cấu trúc dạng sợi ở vùng rìa heliosphere. Đây là khu vực phức tạp, nơi ảnh hưởng của Mặt Trời gặp môi trường liên sao.","Các quan sát mới có thể giúp cải thiện mô hình về cấu trúc và động lực học của vùng biên này. Cần thêm dữ liệu để kiểm tra các giả thuyết về nguồn gốc và tính ổn định của cấu trúc.","Giá trị của phát hiện nằm ở việc mở rộng dữ liệu quan sát cho một vùng không gian khó tiếp cận, không phải ở một kết luận cuối cùng về cơ chế vật lý."],source:"https://science.nasa.gov/",sourceName:"NASA Science"}
];

const list = document.getElementById("articleList");
const search = document.getElementById("searchInput");
const dialog = document.getElementById("articleDialog");
let category = "Tất cả", savedOnly = false, currentArticle = null;
const saved = new Set(JSON.parse(localStorage.getItem("nexus-saved") || "[]"));
const today = new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"long",year:"numeric"}).format(new Date());
document.getElementById("todayLabel").textContent = today.toUpperCase();

function render(){
 const q=search.value.trim().toLocaleLowerCase("vi");
 const data=articles.filter(a=>(category==="Tất cả"||a.category===category)&&(!savedOnly||saved.has(a.id))&&(!q||(a.title+" "+a.summary+" "+a.category).toLocaleLowerCase("vi").includes(q)));
 document.getElementById("articleCount").textContent=String(data.length).padStart(2,"0")+" BÀI";
 list.innerHTML=data.length?data.map(a=>`<article class="article-card" data-id="${a.id}" tabindex="0" role="button" aria-label="Đọc ${a.title}"><div><div class="article-kicker">${a.category.toUpperCase()} ${saved.has(a.id)?" · ★ ĐÃ LƯU":""}</div><h3>${a.title}</h3><p>${a.summary}</p><div class="article-meta"><span>${a.date}</span><span>•</span><span>${a.read} đọc</span></div></div><div class="article-thumb">${a.mark}</div></article>`).join(""):`<div class="empty">Chưa có bài viết phù hợp.<br>Hãy thử từ khóa hoặc chủ đề khác.</div>`;
 list.querySelectorAll(".article-card").forEach(el=>{el.addEventListener("click",()=>openArticle(el.dataset.id));el.addEventListener("keydown",e=>{if(e.key==="Enter")openArticle(el.dataset.id)})});
}
function persist(){localStorage.setItem("nexus-saved",JSON.stringify([...saved]));render()}
function setSavedMode(on){savedOnly=on;document.getElementById("savedToggle").setAttribute("aria-pressed",String(on));document.getElementById("savedToggle").textContent=on?"★ Đang xem":"☆ Đã lưu";document.getElementById("navSaved").classList.toggle("active",on);render()}
function openArticle(id){
 currentArticle=articles.find(a=>a.id===id);if(!currentArticle)return;
 document.getElementById("dialogCategory").textContent=currentArticle.category.toUpperCase();
 document.getElementById("dialogDate").textContent=currentArticle.date+"  /  "+currentArticle.read.toUpperCase()+" ĐỌC";
 document.getElementById("dialogTitle").textContent=currentArticle.title;
 document.getElementById("dialogSummary").textContent=currentArticle.summary;
 document.getElementById("dialogBody").innerHTML=currentArticle.body.map(p=>`<p>${p}</p>`).join("");
 document.getElementById("dialogSource").href=currentArticle.source;
 document.getElementById("dialogSource").textContent="Nguồn: "+currentArticle.sourceName+" ↗";
 updateSaveButton();dialog.showModal();
}
function updateSaveButton(){document.getElementById("dialogSave").textContent=saved.has(currentArticle.id)?"★ Đã lưu bài viết":"☆ Lưu bài viết"}
document.getElementById("dialogSave").addEventListener("click",()=>{if(saved.has(currentArticle.id))saved.delete(currentArticle.id);else saved.add(currentArticle.id);persist();updateSaveButton()});
document.getElementById("closeDialog").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
search.addEventListener("input",render);
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));setSavedMode(false)});
document.getElementById("savedToggle").addEventListener("click",()=>setSavedMode(!savedOnly));
document.getElementById("navSaved").addEventListener("click",()=>{setSavedMode(!savedOnly);document.getElementById("articleList").scrollIntoView({behavior:"smooth"})});
document.querySelectorAll("[data-nav]").forEach(el=>el.addEventListener("click",()=>{document.querySelectorAll("[data-nav]").forEach(x=>x.classList.remove("active"));el.classList.add("active")}));
render();

let deferredPrompt;
const installBtn=document.getElementById("installBtn");
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;installBtn.hidden=false});
installBtn.addEventListener("click",async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;installBtn.hidden=true});
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}))}
