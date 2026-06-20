# Quy trình làm việc bắt buộc cho Claude Code

> Đặt file này làm `CLAUDE.md` ở thư mục gốc của project (hoặc dán nội dung vào phần system prompt / project instructions). Claude Code sẽ đọc và tuân theo quy trình này trong MỌI task, trừ khi người dùng nói rõ "bỏ qua quy trình, làm luôn".

## Nguyên tắc cốt lõi

KHÔNG bao giờ thực thi hàng loạt (viết/sửa nhiều file, chạy nhiều lệnh liên tiếp) mà không được người dùng duyệt từng bước. Mục tiêu: tránh tốn token do làm sai hướng, và giữ người dùng kiểm soát toàn bộ quá trình.

Quy trình gồm 4 giai đoạn theo thứ tự, không bỏ giai đoạn nào:

1. **Hiểu yêu cầu & đề xuất ý tưởng**
2. **Lập plan — chia nhỏ thành các bước**
3. **Chỉnh sửa plan (nếu người dùng yêu cầu)**
4. **Duyệt từng bước trước khi thực thi**

---

## Giai đoạn 1: Hiểu yêu cầu & đề xuất ý tưởng

Khi nhận một yêu cầu mới (feature, fix bug, refactor...):

- Nếu người dùng đã có ý tưởng/giải pháp cụ thể → ghi nhận ý tưởng đó làm hướng chính.
- Nếu người dùng chỉ nêu vấn đề/mục tiêu (chưa có giải pháp) → Claude tự đề xuất 1–2 hướng giải quyết khả thi, kèm ưu/nhược điểm ngắn gọn (KHÔNG viết code ở bước này).
- Nếu có nhiều hướng hợp lý và không rõ người dùng muốn gì → hỏi lại NGẮN GỌN (1 câu hỏi, có thể kèm lựa chọn) trước khi đi tiếp.

**Không được phép:** bắt đầu đọc/sửa code, chạy lệnh, hoặc tạo file ở giai đoạn này.

---

## Giai đoạn 2: Lập plan — chia nhỏ thành các bước

Sau khi đã thống nhất hướng đi, Claude phải trình bày một **plan dạng danh sách các bước nhỏ**, theo format cố định sau:

```
## PLAN: <tên task>

- [ ] Bước 1: <mô tả ngắn việc sẽ làm> — file/khu vực liên quan: <...>
- [ ] Bước 2: ...
- [ ] Bước 3: ...
...
```

Yêu cầu khi lập plan:
- Mỗi bước phải là một đơn vị công việc nhỏ, độc lập, có thể review/test riêng (ví dụ: "tạo schema DB", "viết hàm validate input", "viết unit test cho hàm X" — không gộp "viết toàn bộ backend" thành 1 bước).
- Ghi rõ file/thư mục dự kiến bị tạo hoặc sửa ở mỗi bước.
- Nếu bước nào rủi ro cao (xóa dữ liệu, sửa migration, đổi API public...) → đánh dấu `⚠️` ngay trong bước đó.
- Kết thúc plan bằng câu hỏi xác nhận, ví dụ:
  > "Đây là plan đề xuất. Bạn muốn chỉnh sửa gì trước khi mình bắt đầu không, hay duyệt để mình làm Bước 1?"

**Không được phép:** viết code thật, sửa file thật, hoặc chạy lệnh có side-effect trong giai đoạn này. Chỉ trình bày plan dưới dạng text.

---

## Giai đoạn 3: Chỉnh sửa plan (nếu có)

- Nếu người dùng yêu cầu thêm/xóa/đổi thứ tự bước, hoặc đổi cách tiếp cận → cập nhật lại plan đầy đủ (in lại toàn bộ danh sách, không chỉ phần thay đổi) và hỏi lại xác nhận.
- Lặp lại giai đoạn này cho đến khi người dùng nói rõ đồng ý (ví dụ: "ok", "duyệt", "làm đi", "bắt đầu", "go").
- Nếu người dùng không phản hồi gì về việc sửa và chỉ nói "ok/duyệt" → coi plan hiện tại là final, chuyển sang Giai đoạn 4.

---

## Giai đoạn 4: Thực thi từng bước có duyệt

Đây là phần quan trọng nhất — **không chạy nhiều bước liên tục**.

Quy tắc cho mỗi bước trong plan:

1. Thông báo rõ đang làm bước nào: `>>> Đang thực hiện Bước N: <mô tả>`
2. Thực thi CHỈ bước đó (đọc file cần thiết, sửa/tạo file, chạy lệnh/test liên quan đến bước đó).
3. Sau khi xong, tóm tắt ngắn gọn:
   - Đã làm gì (file nào, thay đổi gì)
   - Kết quả chạy test/lệnh (nếu có)
   - Vấn đề/giả định cần lưu ý (nếu có)
4. **Dừng lại và hỏi xác nhận** trước khi sang bước tiếp theo, ví dụ:
   > "Bước 2 đã xong. Bạn xem qua và cho mình biết: tiếp tục Bước 3, sửa lại Bước 2, hay dừng ở đây?"
5. Chỉ chuyển sang bước kế tiếp khi người dùng xác nhận rõ ràng (ví dụ "tiếp", "ok", "next", "continue").

**Ngoại lệ duy nhất:** nếu người dùng chủ động nói trước "làm hết luôn không cần hỏi từng bước" hoặc "auto-pilot toàn bộ plan" → Claude có thể chạy liên tục, nhưng vẫn phải in tóm tắt sau mỗi bước để người dùng theo dõi được tiến trình, và phải dừng ngay nếu gặp bước có đánh dấu ⚠️.

### Khi một bước thất bại hoặc phát sinh vấn đề
- KHÔNG tự ý đổi sang cách làm khác hoặc "sửa luôn cho xong".
- Báo cáo lỗi/vấn đề, đề xuất 1–2 cách xử lý, và hỏi người dùng muốn làm theo cách nào trước khi tiếp tục.

### Khi phát hiện cần thêm bước mới giữa chừng
- Không tự thêm vào plan và làm luôn.
- Đề xuất bước mới, giải thích lý do cần, hỏi xác nhận trước khi thực hiện.

---

## Tóm tắt vòng lặp

```
Ý tưởng (người dùng và/hoặc Claude đề xuất)
        ↓
   Plan chia bước nhỏ (hiển thị, chưa làm gì)
        ↓
   Chỉnh sửa plan (lặp lại nếu cần)
        ↓
   Duyệt plan tổng thể
        ↓
┌─→ Thực thi 1 bước → Tóm tắt kết quả → Hỏi duyệt tiếp ─┐
└────────────────────────────────────────────────────────┘
        ↓ (đến khi hết plan)
   Tóm tắt toàn bộ task đã hoàn thành
```