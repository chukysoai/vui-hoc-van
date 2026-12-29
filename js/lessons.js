// Nội dung bài học, tự soạn. Mỗi bài: mã | tên | chữ mới (để trống nếu là bài vần) | từ=hình | câu | hướng dẫn cho người lớn.
// Mã bài lưu trong tiến độ của bé nên không đổi. Mỗi hình chỉ dùng cho một từ.
const PARTS = [
  { name: 'Âm và chữ', list: `
l1 | a b c e ê | a b c e ê | ba=👨 bà=👵 cá=🐟 cà=🍆 bé=👶 | A, bà! / Ba bế bé. / Bà bế bé.
 > Con nhìn chữ nói được âm, và ghép được hai âm thành một tiếng. > Viết chữ to lên giấy, người lớn đọc âm, con chạy tới đứng lên đúng chữ. > Con dễ lẫn e với ê. Chỉ vào cái mũ của ê và đọc chậm từng chữ.
l2 | o ô ơ | o ô ơ | bò=🐄 cỏ=🌿 cô=👩‍🏫 cờ=🚩 bơ=🥑 cọ=🖌️ | Bò có cỏ. / Cô có cờ. / Bé có bơ.
 > Con phân biệt được o, ô, ơ bằng cả mắt và tai. > Làm miệng tròn đọc "o", chúm lại đọc "ô", kéo bẹt ra đọc "ơ", cho con soi gương làm theo. > Ba chữ chỉ khác cái mũ và cái râu. Cho con tô phần khác nhau bằng bút màu.
l3 | d đ h l | d đ h l | lá=🍃 đá=🪨 dê=🐐 lê=🍐 hổ=🐅 đỏ=🔴 hề=🤡 | Dê có lá. / Hổ ở hồ đá. / Bà có lê đỏ.
 > Con ghép được bốn âm mới với các nguyên âm đã học. > Tìm trong nhà ba món bắt đầu bằng "đờ", rồi ba món bắt đầu bằng "lờ". > d và đ chỉ khác một nét ngang. Hỏi con: "Chữ này có gạch ngang không?"
l3b | i u | i u | bí=🎃 cú=🦉 dù=☂️ đi=🚶 củ=🥕 | Cú ở lá đa. / Bà có bí, có lê. / Bé đi bộ, có dù.
 > Con đọc được tiếng có i và u, kèm đủ các dấu. > Vẽ chữ bằng ngón tay lên lưng con, con đoán chữ gì. > u dễ lẫn với n khi viết. Nói với con: u mở miệng lên trời.
l4 | m n r t | m n r t | mẹ=👩 nơ=🎀 tủ=🗄️ rổ=🧺 mì=🍝 tổ=🪺 tô=🥣 nỏ=🏹 | Mẹ có tô mì. / Bé có nơ đỏ. / Tủ to, rổ đỏ.
 > Con đọc trơn được tiếng có hai chữ, không cần ngắt từng âm. > Chơi đi chợ: con đọc thẻ chữ rồi mang đúng món về. > m có hai cái cổng, n có một cái cổng. Cho con đếm cổng.
l4b | g s v x | g s v x | gà=🐓 xe=🚗 vẽ=🖍️ sò=🐚 gỗ=🪵 vé=🎫 số=🔢 vở=📓 vớ=🧦 vỗ=👏 | Mẹ vẽ xe. / Gà ở bờ hồ. / Bé có vở vẽ.
 > Con nhận ra s và x, và nhớ mặt chữ của từng từ. > Viết "sò" và "xe" ra hai góc bàn, con xếp hình vào đúng góc. > Giọng Nam đọc s và x gần giống nhau. Con cần nhớ bằng mắt, đừng chỉ nghe.
l5 | ch kh th ư | ư ch kh th | chó=🐕 khỉ=🐒 thỏ=🐇 chợ=🛍️ thư=✉️ chữ=🔤 thẻ=💳 chỉ=🧵 | Khỉ có thư. / Bà đi chợ. / Chó, thỏ ở chợ.
 > Con hiểu hai chữ đứng cạnh nhau vẫn đọc thành một âm. > Che chữ h, hỏi con âm gì; mở ra, hỏi lại. > Con hay đọc rời "cờ - hờ". Nhắc: hai chữ nắm tay nhau thì đọc một âm.
l5b | nh ph tr gh | nh ph tr gh | nhà=🏠 nho=🍇 phở=🍜 tre=🎋 ghế=🪑 phà=⛴️ phố=🏙️ trà=🍵 ghi=📝 | Khỉ có nho. / Thỏ ở nhà tre. / Ba mẹ cho bé ghế nhỏ.
 > Con đọc được nh, ph, tr và biết gh đọc giống g. > Đi dạo và tìm biển hiệu có chữ "phở", "nhà", "trà". > gh chỉ đứng trước e, ê, i. Chưa cần giảng luật, cứ cho con gặp nhiều lần.
l5c | ng ngh k | ng ngh k | ngủ=😴 nghé=🐂 nghe=🎧 kẻ=📐 kể=🗣️ ngó=👀 | Bà kể, bé nghe. / Nghé ngủ ở bờ hồ. / Bé kẻ vở.
 > Con đọc được ng, ngh và biết k đọc giống c. > Trước khi ngủ, bố mẹ kể chuyện, con giơ tay mỗi khi nghe tiếng có "ngờ". > ng khó phát âm khi đứng đầu. Cho con nói "ngủ ngon", "nghe nè" nhiều lần.
l5d | gi qu p y | gi q p y | giỏ=🛒 già=👴 quà=🎁 quê=🏡 giá=🏷️ gió=💨 giờ=⏰ | Bé về quê. / Bà cho bé giỏ quà. / Gió về, lá đổ.
 > Con đọc được gi và qu như một âm. > Gói vài món nhỏ làm quà, dán thẻ chữ lên, con đọc đúng thì được mở. > Giọng Nam đọc gi, d và v khá giống nhau. Cho con nhìn chữ khi đọc.` },
  { name: 'Vần dễ', list: `
l6 | an ăn ân | | khăn=🧣 cân=⚖️ chân=🦶 bạn=👫 đàn=🎸 ván=🛹 ăn=😋 nhẫn=💍 rắn=🐍 | Bà có khăn. / Rắn ở sân nhà. / Bạn Lan có đàn.
 > Con ghép nguyên âm với n ở cuối thành vần, rồi thêm âm đầu. > Viết vần "an" lên giấy, đổi thẻ âm đầu: b, l, đ. Con đọc từng tiếng mới. > Giọng Nam đọc "an" gần giống "ang". Chỉ vào chữ cuối và cho con nhớ mặt chữ.
l6b | on ôn ơn | | nón=👒 son=💄 tròn=⭕ bốn=4️⃣ hôn=😘 sơn=🎨 | Mẹ hôn bé. / Ba sơn nhà. / Bé vẽ bốn ô tròn.
 > Con đọc đúng ba vần và không lẫn các dấu mũ. > Tìm trong nhà những đồ vật hình tròn, vừa tìm vừa đếm tới bốn. > Con quên mũ của ô. Hỏi: "Chữ này đội mũ hay để đầu trần?"
l6c | en ên in un | | đèn=💡 sen=🪷 kèn=🎺 nến=🕯️ lên=⬆️ pin=🔋 chín=9️⃣ giun=🪱 phun=⛲ | Đèn pin ở trên ghế. / Bé nghe kèn. / Mẹ cho nến lên bàn.
 > Con đọc trơn được tiếng có bốn vần mới. > Tắt đèn, rọi đèn pin vào từng thẻ chữ, con đọc chữ được rọi. > Con hay bỏ sót chữ n. Cho con chỉ tay hết tiếng rồi mới đọc.
n1 | am ăm âm | | cam=🍊 tám=8️⃣ năm=5️⃣ tắm=🛁 nằm=🛌 nấm=🍄 ấm=🫖 đấm=👊 | Bé tắm ấm. / Mẹ có năm quả cam. / Bạn nằm trên thảm.
 > Con ngậm môi lại ở cuối vần khi đọc m. > Đọc "a", rồi ngậm môi thành "am". Cho con sờ môi mình để cảm nhận. > Con lẫn am với an. Hỏi: "Đọc xong môi con ngậm hay mở?"
n2 | om ôm ơm | | xóm=🏘️ nhóm=👪 tôm=🦐 ôm=🤗 gốm=🏺 cơm=🍚 thơm=🍍 | Mẹ ôm bé. / Bé ăn cơm, ăn tôm. / Cả xóm ăn thơm.
 > Con đọc được ba vần có m và hiểu nghĩa của từ. > Trong bữa cơm, con chỉ món nào đọc tên món đó. > "Thơm" vừa là trái thơm vừa là mùi thơm. Đặt hai câu cho con nghe.
n3 | em êm im um | | em=👧 kem=🍦 xem=📺 đêm=🌃 chim=🐦 tim=❤️ kim=🪡 cúm=🤧 | Em ăn kem. / Đêm, bé xem phim. / Chim ở trên nhà.
 > Con đọc được bốn vần và đọc liền cả câu ngắn. > Vẽ trái tim, trong đó viết tên những người con thương. > Giọng Nam đọc "êm" và "im" đôi khi gần nhau. Đọc chậm và kéo dài nguyên âm.
n4 | ai ay ây | | nai=🦌 tai=👂 hai=2️⃣ tay=✋ giày=👟 váy=👗 bảy=7️⃣ mây=☁️ cây=🌳 | Hai tai nai to. / Bé đi giày, có váy đỏ. / Mây bay qua cây.
 > Con phân biệt được ai với ay. > Chơi "tay đâu, tai đâu": người lớn giơ thẻ chữ, con chỉ vào đúng chỗ trên người. > "Tai" và "tay" nghe gần giống nhau. Nhắc con nhìn chữ cuối là i hay y.
n5 | oi ôi ơi ui ưi | | voi=🐘 nói=💬 môi=💋 chổi=🧹 bơi=🏊 dơi=🦇 mũi=👃 núi=⛰️ túi=👜 gửi=📤 | Voi đi lên núi. / Bé bơi với ba. / Mẹ gửi quà cho bà.
 > Con đọc được năm vần có i ở cuối. > Bịt mắt, cho con ngửi rồi nói mùi gì, xong đọc thẻ "mũi". > Con lẫn ôi với ơi. Cho con đọc cặp "môi" và "bơi" cạnh nhau.
l8 | ao eo | | mèo=🐈 kẹo=🍬 heo=🐷 sao=⭐ táo=🍎 áo=👕 báo=🐆 dao=🔪 chào=👋 | Mèo con đi ra hồ. / Heo ăn táo. / Bé chào bà.
 > Con đọc trơn được ao, eo và chào hỏi bằng câu đủ ý. > Đếm sao vẽ trên giấy, mỗi ngôi sao viết một tiếng có "ao". > Con viết "au" thay cho "ao". Đọc chậm và cho con nhìn chữ o ở cuối.
n6 | au âu iu êu ưu | | sáu=6️⃣ tàu=🚢 gấu=🐻 trâu=🐃 cầu=🌉 râu=🧔 rìu=🪓 lều=⛺ cừu=🐑 | Tàu đi qua cầu. / Trâu và cừu ăn cỏ. / Gấu ở lều to.
 > Con đọc được năm vần có u ở cuối. > Lấy khăn làm lều, vào trong đọc ba câu của bài. > "Cừu" hay bị đọc thành "kiều". Chỉ vào chữ ư và đọc lại.` },
  { name: 'Vần có âm cuối', list: `
l7 | ang ăng âng | | trăng=🌙 răng=🦷 nắng=☀️ vàng=🟡 sáng=🌅 bảng=📋 tầng=🏢 thang=🪜 | Trăng tròn trên sân nhà. / Nắng vàng, trời sáng. / Tám bạn leo thang.
 > Con nhận ra hai chữ ng ở cuối đọc thành một âm. > Tối ra ngắm trăng, đọc câu "Trăng tròn trên sân nhà". > Giọng Nam đọc "ăn" và "ăng" giống nhau. Đây là chỗ cần nhớ mặt chữ nhất.
n7 | ong ông ung ưng | | ong=🐝 bóng=⚽ vòng=📿 sông=🏞️ hồng=🌹 trống=🥁 thùng=🛢️ trứng=🥚 rừng=🌲 mừng=🎉 | Con ong bé tí. / Bé đá bóng. / Trong rừng có sông.
 > Con đọc được bốn vần và đọc câu có nhịp nghỉ. > Gõ trống theo từng tiếng của câu, mỗi tiếng một nhịp. > Con lẫn ung với ưng. Cho con soi gương: "u" chúm môi, "ư" kéo ngang.
n8 | anh ênh inh | | anh=👦 bánh=🍰 canh=🍲 chanh=🍋 tranh=🖼️ xanh=🟢 bệnh=🤒 kính=👓 lính=💂 | Anh ăn bánh. / Bà đeo kính xem tranh. / Mẹ nấu canh chanh.
 > Con đọc được vần có nh ở cuối. > Cùng làm một món đơn giản, con đọc tên từng thứ dùng để nấu. > Giọng Nam đọc "ênh" gần "ên". Nhắc con nhìn hai chữ cuối.
n9 | at ăt ât | | hát=🎤 cát=🏖️ hạt=🌰 mắt=👁️ cắt=✂️ mặt=🙂 mật=🍯 | Bé hát cho bà nghe. / Bé nhặt hạt dẻ. / Gấu ăn mật ong.
 > Con đọc được vần ngắn kết thúc bằng t. > Viết chữ lên cát hoặc khay gạo bằng ngón tay. > Vần có t chỉ đi với dấu sắc hoặc dấu nặng. Giọng Nam đọc "ăt" gần "ăc", con cần nhớ chữ.
n10 | ot ôt ơt | | giọt=💧 ngọt=🧁 một=1️⃣ sốt=🌡️ cột=🏛️ ớt=🌶️ vợt=🏸 | Một giọt mật ngọt. / Bé bị sốt. / Ớt cay, bánh ngọt.
 > Con đọc được ba vần và so được vị ngọt, cay. > Nếm thử một món ngọt, con nói "ngọt" rồi tìm thẻ chữ. > Con bỏ dấu nặng. Chỉ vào chấm dưới chữ và đọc xuống giọng.
n11 | et êt it ut ưt | | vẹt=🦜 sét=⚡ tết=🧧 mệt=😩 vịt=🦆 thịt=🥩 bút=🖊️ nút=🔘 hút=🥤 vứt=🚮 | Vịt bơi ở hồ. / Tết, bé về quê. / Bé vứt vỏ vào thùng.
 > Con đọc được năm vần kết thúc bằng t. > Dọn đồ chơi cùng con, mỗi món đọc một thẻ chữ. > Con lẫn it với ich. Cho con đọc cặp "vịt" và "lịch" sau khi học xong bài ach, êch, ich.
n12 | ac ăc âc | | bác=👨‍🌾 nhạc=🎵 rác=🗑️ hạc=🦢 bạc=🥈 mặc=🧥 nhấc=🏋️ | Bác nghe nhạc. / Bé mặc áo ấm. / Hạc bay qua hồ.
 > Con đọc được vần kết thúc bằng c. > Bật nhạc, khi nhạc dừng con đọc nhanh một thẻ chữ. > "Mặc" và "mặt" giọng Nam đọc giống nhau. Đặt câu: "mặc áo", "rửa mặt".
n13 | oc ôc uc ưc | | sóc=🐿️ khóc=😭 tóc=💇 đọc=📖 học=🧑‍🎓 ốc=🐌 cúc=🌼 mực=🦑 bực=😠 | Bé học, bé đọc. / Em khóc, chị dỗ em. / Sóc ở gốc cây.
 > Con đọc được bốn vần và nói được cảm xúc của mình. > Làm mặt khóc, mặt bực, mặt mừng, con đoán và chỉ chữ. > Con đọc "ôc" thành "ôt". Cho con nhìn chữ c ở cuối.
n14 | ach êch ich | | sách=📚 gạch=🧱 tách=☕ ếch=🐸 lịch=📅 xích=⛓️ đích=🏁 thích=👍 chích=💉 | Bé thích đọc sách. / Ếch nhảy lên gạch. / Bé về đích.
 > Con đọc được vần có ch ở cuối. > Cho con chọn một cuốn sách, tìm chữ có vần "ach" trong đó. > Chữ ch đứng cuối đọc nhẹ, không đọc là "chờ".
n15 | ap ăp âp | | đạp=🚴 tháp=🗼 rạp=🎪 cáp=🚡 cặp=🎒 bắp=🌽 đập=🔨 tập=🤸 | Ba đạp xe đi làm. / Bé ăn bắp. / Bé đeo cặp đi học.
 > Con khép môi nhanh ở cuối vần có p. > Soạn cặp đi học cùng con, đọc tên từng món. > Con lẫn ap với at. Hỏi: "Cuối tiếng môi con có khép không?"
n16 | op ôp ơp | | cọp=🐯 bóp=👛 hộp=📦 chớp=🌩️ lớp=🏫 | Cọp ngủ trong rừng. / Lớp học có bốn hộp bút. / Trời có sấm chớp.
 > Con đọc được ba vần và kể được chuyện ở lớp. > Giấu một món trong hộp, viết ba từ gợi ý cho con đọc rồi đoán. > "Cọp" và "hổ" là một con vật. Nói cho con biết hai cách gọi.
n17 | ep êp ip up | | dép=🩴 kẹp=📎 bếp=🍳 nhịp=🎼 cúp=🏆 chụp=📸 giúp=🤝 | Bé giúp mẹ ở bếp. / Ba chụp hình cho bé. / Dép ở trên kệ.
 > Con đọc được bốn vần và làm theo câu ngắn. > Viết việc nhỏ lên giấy, như "xếp dép", con đọc rồi làm. > Con lẫn êp với ip. Kéo dài nguyên âm trước rồi mới khép môi.` },
  { name: 'Vần đôi', list: `
d1 | ia ua ưa | | đĩa=🍽️ nĩa=🍴 cua=🦀 rùa=🐢 vua=🤴 dưa=🍉 sữa=🥛 mưa=🌧️ ngựa=🐎 lửa=🔥 | Rùa và cua đi chơi. / Trời mưa, bé ở nhà. / Vua có ngựa.
 > Con đọc hai nguyên âm liền nhau thành một vần. > Con dọn bàn ăn: đọc thẻ "đĩa", "nĩa" rồi đặt đúng chỗ. > Con đọc rời "u - a". Nhắc con lướt thật nhanh từ âm trước sang âm sau.
d2 | iên uôn ươn | | biển=🌊 điện=🔌 kiến=🐜 tiền=💵 buồn=😢 cuộn=🧻 vườn=🪴 | Đàn kiến đi trong vườn. / Cả nhà ra biển. / Bé buồn, mẹ ôm bé.
 > Con đọc được vần có ba chữ. > Quan sát đàn kiến, rồi cùng nói một câu có từ "kiến". > Vần dài nên con hay sót chữ. Cho con tô mỗi chữ một màu.
d3 | iêm uôm ươm | | kiếm=⚔️ điểm=💯 tiệm=🏪 buồm=⛵ bướm=🦋 | Bướm bay trong vườn. / Mẹ ra tiệm mua kẹo. / Bé có điểm tám.
 > Con đọc được ba vần và nhớ chữ m ở cuối. > Gấp thuyền giấy có buồm, viết lên buồm một từ của bài. > Giọng Nam đọc "bướm" gần "bứm". Đọc chậm "ươ" rồi mới khép môi.
d4 | iêng uông ương | | miệng=👄 chuông=🔔 vuông=🟦 uống=🧃 đường=🛣️ giường=🛏️ xương=🦴 gương=🪞 nướng=🍢 | Chuông kêu, bé ra mở cửa. / Bé soi gương. / Chó gặm xương trên đường.
 > Con đọc được vần có bốn chữ. > Tìm đồ vật hình vuông trong nhà, ai tìm được nhiều hơn thì thắng. > "Uôn" và "uông" giọng Nam đọc giống nhau. Cho con nhớ mặt chữ "chuông", "buồn".
d5 | iêt uôt ươt iêp ươp | | viết=✍️ chuột=🐭 ướt=💦 trượt=🛷 lướt=🏄 thiệp=💌 mướp=🥒 | Chuột bị ướt. / Bé viết thiệp cho mẹ. / Mẹ nấu canh mướp.
 > Con đọc được vần dài kết thúc bằng t hoặc p. > Cùng làm một tấm thiệp, con tự viết một từ. > Con quên dấu vì vần dài. Đọc xong vần rồi mới thêm dấu.
d6 | iêc uôc ươc | | xiếc=🤹 việc=💼 thuốc=💊 nước=🚰 thước=📏 bước=👣 | Bé uống nước. / Bé bị sốt, phải uống thuốc. / Bé xem xiếc.
 > Con đọc được ba vần kết thúc bằng c. > Đo đồ vật bằng bước chân rồi bằng thước, vừa đo vừa đếm. > "Uôc" và "uôt" giọng Nam đọc gần nhau. Cho con nhớ cặp "thuốc" và "chuột".
d7 | iêu yêu ươu uôi ươi | | chiều=🌇 diều=🪁 yêu=🥰 hươu=🦒 chuối=🍌 muối=🧂 muỗi=🦟 cười=😄 lưỡi=👅 mười=🔟 | Chiều, bé thả diều. / Bé yêu bà. / Khỉ cười vì có chuối.
 > Con đọc được vần có ba nguyên âm liền nhau. > Mỗi người nói một câu bắt đầu bằng "Con yêu". > "Hươu" hay bị đọc thành "hiu". Đọc thật chậm từng phần rồi nối lại.` },
  { name: 'Vần khó', list: `
k1 | oa oe uy | | hoa=🌸 loa=🔊 khóa=🔒 khỏe=💪 xòe=🖐️ hủy=❌ | Bé tặng mẹ hoa. / Mỗi ngày bé tập cho khỏe. / Ba khóa cửa.
 > Con tròn môi lướt nhanh sang âm sau. > Đọc "o - a" nhanh dần tới khi thành "oa", như trò kéo dây. > Con đọc "hoa" thành "ha". Nhắc con chúm môi trước.
k2 | oan oăn oai oay | | ngoan=😇 toán=🧮 xoăn=👩‍🦱 khoai=🍠 xoài=🥭 xoay=🔄 | Bé ngoan, bé học toán. / Bà cho bé khoai và xoài. / Chị có tóc xoăn.
 > Con đọc được vần có âm lướt ở đầu. > Đi chợ cùng con, đọc biển tên "khoai", "xoài". > Giọng Nam hay lướt mất chữ o. Cho con chỉ tay vào chữ o khi đọc.
k3 | uân uyên uyêt | | xuân=🌱 tuần=🗓️ thuyền=🛶 truyện=📕 tuyết=❄️ | Thuyền đi trên sông. / Bé đọc truyện cho em. / Mùa xuân có hoa.
 > Con đọc được ba vần khó nhất của lớp 1. > Mỗi tối đọc một trang truyện, con đọc những từ đã học. > "Uyên" có bốn chữ. Tách thành "u" và "yên" rồi nối lại.
k4 | oat uyt uya | | thoát=🚪 huýt=😗 khuya=🌌 | Đêm khuya, trăng sáng. / Bé huýt sáo. / Mèo thoát ra vườn.
 > Con đọc được các vần ít gặp và ôn lại cả chương trình. > Cho con chọn ba bài cũ thích nhất để đọc lại. > Các vần này hiếm gặp. Con đọc chậm cũng không sao.` },
];
const LESSONS = PARTS.flatMap((part, at) => part.list.trim().split(/\n(?! )/).map((row) => {
  const [line, tip] = row.split(/\n > /); const [id, title, letters, words, sentences] = line.split('|').map((x) => x.trim());
  const [goal, home, hard] = tip.split(' > ');
  return { id, title, part: at, stage: part.name, letters: letters ? letters.split(' ') : [], rimes: letters ? [] : title.split(' '),
    words: words.split(' ').map((w) => w.split('=')), sentences: sentences.split(' / '), tip: { goal, home, hard } };
}));
if (typeof module !== 'undefined') module.exports = { PARTS, LESSONS };
