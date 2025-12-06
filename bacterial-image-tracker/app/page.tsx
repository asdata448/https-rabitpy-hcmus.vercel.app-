import { Microscope, Code, BookOpen, Play, CheckCircle, Activity, Brain, BarChart3, Target, Zap } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function RABiTPyPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <Microscope className="w-6 h-6 text-primary" />
            <span className="text-xl font-bold">RABiTPy - Khung Phát Triển Theo Dõi Vi Khuẩn</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="py-12 px-4 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm mb-6">
            <Brain className="w-4 h-4" />
            <span>Phân Tích Vi Khuẩn Dựa Trên Trí Tuệ Nhân Tạo</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Tài Liệu Đầy Đủ Về RABiTPy</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Phát hiện, phân đoạn và theo dõi chuyển động vi khuẩn bằng Mạng Nơ-ron, Ngưỡng Thích Ứng và Ngưỡng Toán
          </p>
        </div>
      </section>

      {/* Main Tabs */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-7xl">
          <Tabs defaultValue="research" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="research" className="text-base">
                <Target className="w-4 h-4 mr-2" />
                Nghiên Cứu RABiTPy
              </TabsTrigger>
              <TabsTrigger value="walkthrough" className="text-base">
                <Code className="w-4 h-4 mr-2" />
                Hướng Dẫn Code
              </TabsTrigger>
            </TabsList>

            {/* Tab 1: RABiTPy Research */}
            <TabsContent value="research" className="space-y-8">
              {/* Overview */}
              <section id="overview">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <BookOpen className="w-8 h-8 text-primary" />
                  Tổng Quan
                </h2>
                <Card className="p-8">
                  <div className="prose prose-sm max-w-none">
                    <h3 className="text-2xl font-bold mb-4">Phát Hiện và Phân Đoạn Vi Khuẩn bằng RABiTPy</h3>
                    <p className="leading-relaxed mb-4 text-base">
                      RABiTPy là một khung phát triển phân tích hình ảnh tiên tiến được thiết kế để phát hiện, phân đoạn
                      và theo dõi chuyển động của vi khuẩn trong các video kính hiển vi. Khung này kết hợp ba phương
                      pháp chính: Mạng Nơ-ron (Neural Networks), Ngưỡng Thích Ứng (Adaptive Thresholding), và Ngưỡng
                      Thuật Toán (Algorithmic Thresholding).
                    </p>
                    <div className="bg-primary/5 border-l-4 border-primary p-4 my-6">
                      <p className="font-semibold mb-2">Mục Tiêu Nghiên Cứu:</p>
                      <p className="text-muted-foreground">
                        Tự động hóa quá trình phát hiện và theo dõi vi khuẩn, trích xuất các tham số hình thái học
                        (morphological parameters) như diện tích, chu vi, độ dài, và phân tích quỹ đạo chuyển động để
                        nghiên cứu hành vi vi sinh vật.
                      </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4 my-6">
                      <div className="bg-card border rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <Brain className="w-6 h-6 text-primary flex-shrink-0" />
                          <div>
                            <h4 className="font-bold mb-1">Phát Hiện Dựa Trên AI</h4>
                            <p className="text-sm text-muted-foreground">
                              Sử dụng mạng nơ-ron để phát hiện và phân đoạn chính xác các tế bào vi khuẩn
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-card border rounded-lg p-4">
                        <div className="flex items-start gap-3">
                          <Activity className="w-6 h-6 text-primary flex-shrink-0" />
                          <div>
                            <h4 className="font-bold mb-1">Theo Dõi Chuyển Động</h4>
                            <p className="text-sm text-muted-foreground">
                              Theo dõi quỹ đạo chuyển động của từng vi khuẩn qua từng khung hình video
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </section>

              {/* Methodology */}
              <section id="methodology">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <Zap className="w-8 h-8 text-primary" />
                  Phương Pháp Luận
                </h2>

                {/* Workflow */}
                <Card className="p-8 mb-6">
                  <h3 className="text-2xl font-bold mb-4">Quy Trình Làm Việc (Workflow)</h3>
                  <div className="mb-6">
                    <img
                      src="/images/fig1.webp"
                      alt="Quy trình làm việc RABiTPy"
                      className="w-full rounded-lg border"
                    />
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                      <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                        1
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">Dữ Liệu Đầu Vào (Input)</h4>
                        <p className="text-sm text-muted-foreground">
                          Nhập các tệp video (.avi, .mpg, .mpeg, .mp4) hoặc chuỗi hình ảnh (.jpg, .png, .tiff sequences)
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                      <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                        2
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">Phát Hiện Đối Tượng (Object Detection)</h4>
                        <p className="text-sm text-muted-foreground">
                          Phát hiện các tế bào vi khuẩn trong từng khung hình sử dụng một trong ba phương pháp
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                      <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                        3
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">Trích Xuất Đặc Trưng (Features Extraction)</h4>
                        <p className="text-sm text-muted-foreground">
                          Trích xuất các tham số: Diện tích (Area), Tâm (Centroid), Độ dài (Length), Chu vi (Perimeter)
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                      <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                        4
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">Theo Dõi (Tracking)</h4>
                        <p className="text-sm text-muted-foreground">
                          Kết nối các đối tượng phát hiện qua các khung hình để tạo thành quỹ đạo chuyển động hoàn chỉnh
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 bg-muted/50 rounded-lg">
                      <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-bold">
                        5
                      </div>
                      <div>
                        <h4 className="font-bold mb-1">Phân Tích (Analysis)</h4>
                        <p className="text-sm text-muted-foreground">
                          Tạo các biểu đồ phân tích: quỹ đạo, phân bố vận tốc, MSD (Độ Lệch Bình Phương Trung Bình)
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Three Methods */}
                <div className="grid md:grid-cols-3 gap-6">
                  {/* Neural Networks */}
                  <Card className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Brain className="w-6 h-6 text-primary" />
                      <h3 className="text-xl font-bold">Mạng Nơ-ron</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Sử dụng mạng nơ-ron sâu (deep learning) để tự động học các đặc trưng của vi khuẩn và phân đoạn
                      chính xác
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Độ chính xác cao nhất</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Xử lý tốt các trường hợp phức tạp</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Cần tài nguyên tính toán cao</span>
                      </div>
                    </div>
                  </Card>

                  {/* Adaptive Thresholding */}
                  <Card className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Activity className="w-6 h-6 text-primary" />
                      <h3 className="text-xl font-bold">Ngưỡng Thích Ứng</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Tự động điều chỉnh ngưỡng phân đoạn dựa trên biểu đồ tần suất và phân bố cường độ sáng của từng
                      vùng
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Tự động tìm ngưỡng tối ưu</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Phù hợp với ánh sáng không đồng đều</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Xử lý nhanh</span>
                      </div>
                    </div>
                  </Card>

                  {/* Algorithmic Thresholding */}
                  <Card className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Code className="w-6 h-6 text-primary" />
                      <h3 className="text-xl font-bold">Ngưỡng Thuật Toán</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                      Sử dụng các công thức toán học cụ thể (Otsu, Triangle, Isodata) để tính toán ngưỡng phân đoạn
                    </p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Đơn giản và nhanh nhất</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Phù hợp với ảnh có độ tương phản cao</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>Không cần dữ liệu huấn luyện</span>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Detection Comparison */}
                <Card className="p-8 mt-6">
                  <h3 className="text-2xl font-bold mb-4">So Sánh Kết Quả Phát Hiện và Phân Đoạn</h3>
                  <div className="mb-6">
                    <img
                      src="/images/fig2.webp"
                      alt="So sánh kết quả phát hiện và phân đoạn"
                      className="w-full rounded-lg border"
                    />
                  </div>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Hình minh họa kết quả phát hiện và phân đoạn của 5 loài vi khuẩn khác nhau:
                    </p>
                    <ul className="space-y-2 text-sm">
                      <li>
                        <strong>Mycoplasma mobile:</strong> Vi khuẩn di động nhỏ, hình tròn
                      </li>
                      <li>
                        <strong>Spiroplasma eriocheiris:</strong> Vi khuẩn xoắn ốc dài
                      </li>
                      <li>
                        <strong>Proteus mirabilis:</strong> Vi khuẩn hình que phân nhánh
                      </li>
                      <li>
                        <strong>Flavobacterium johnsoniae:</strong> Vi khuẩn trượt hình que dài
                      </li>
                      <li>
                        <strong>Escherichia coli:</strong> Vi khuẩn đại trường hình que ngắn
                      </li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                      Mỗi phương pháp đều cho kết quả phát hiện tương đương, nhưng Mạng Nơ-ron có khả năng phân biệt các
                      tế bào chồng lấn tốt hơn.
                    </p>
                  </div>
                </Card>
              </section>

              {/* Results */}
              <section id="results">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <BarChart3 className="w-8 h-8 text-primary" />
                  Kết Quả và Phân Tích
                </h2>

                {/* Trajectories */}
                <Card className="p-8 mb-6">
                  <h3 className="text-2xl font-bold mb-4">Phân Tích Quỹ Đạo Chuyển Động (Trajectories)</h3>
                  <div className="mb-6">
                    <img src="/images/fig3.webp" alt="Phân tích quỹ đạo" className="w-full rounded-lg border" />
                  </div>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground mb-4">Hình minh họa 4 cột thông tin cho mỗi loài vi khuẩn:</p>
                    <div className="grid md:grid-cols-4 gap-4 text-sm">
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <h4 className="font-bold mb-2">Vi Sinh Vật</h4>
                        <p className="text-muted-foreground">
                          Ảnh kính hiển vi gốc của các loài vi khuẩn được nghiên cứu
                        </p>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <h4 className="font-bold mb-2">Quỹ Đạo</h4>
                        <p className="text-muted-foreground">
                          Tất cả các quỹ đạo chuyển động được theo dõi trong toàn bộ video
                        </p>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <h4 className="font-bold mb-2">Quỹ Đạo Từ Gốc Tọa Độ</h4>
                        <p className="text-muted-foreground">
                          Quỹ đạo được chuẩn hóa về gốc tọa độ để so sánh mẫu hình
                        </p>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <h4 className="font-bold mb-2">Phân Bố Vận Tốc</h4>
                        <p className="text-muted-foreground">
                          Biểu đồ tần suất phân bố vận tốc của tất cả các vi khuẩn
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Detailed Analysis */}
                <Card className="p-8 mb-6">
                  <h3 className="text-2xl font-bold mb-4">Phân Tích Chi Tiết Chuyển Động</h3>
                  <div className="mb-6">
                    <img
                      src="/images/fig4.webp"
                      alt="Phân tích chuyển động chi tiết"
                      className="w-full rounded-lg border"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold mb-3">Các Tham Số Được Phân Tích:</h4>
                      <ul className="space-y-2 text-sm">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>
                            <strong>Chuỗi thời gian:</strong> Vị trí vi khuẩn qua các khung hình
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>
                            <strong>log MSD vs log lag time:</strong> Độ Lệch Bình Phương Trung Bình để xác định kiểu
                            chuyển động
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>
                            <strong>Phân bố tỷ lệ khung hình:</strong> Phân bố tỷ lệ chiều dài/chiều rộng
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>
                            <strong>Tương quan vận tốc và diện tích:</strong> Mối tương quan giữa vận tốc và kích thước
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span>
                            <strong>Phân bố và tần suất góc quay:</strong> Phân tích hướng di chuyển
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold mb-3">Ý Nghĩa Sinh Học:</h4>
                      <div className="bg-primary/5 border-l-4 border-primary p-4 space-y-2 text-sm">
                        <p>
                          <strong>MSD ~ t:</strong> Chuyển động Brown ngẫu nhiên (Brownian motion)
                        </p>
                        <p>
                          <strong>MSD ~ t²:</strong> Chuyển động có định hướng (directed motion)
                        </p>
                        <p>
                          <strong>Tương quan âm Speed-Area:</strong> Tế bào nhỏ di chuyển nhanh hơn
                        </p>
                        <p>
                          <strong>Phân bố góc quay:</strong> Xác định xu hướng di chuyển (thẳng vs. xoắn ốc)
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Validation */}
                <Card className="p-8">
                  <h3 className="text-2xl font-bold mb-4">Xác Thực Độ Chính Xác (Validation)</h3>
                  <div className="mb-6">
                    <img src="/images/fig5.webp" alt="Xác thực độ chính xác" className="w-full rounded-lg border" />
                  </div>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground mb-4">
                      So sánh giữa theo dõi thủ công (Ground Truth) và kết quả từ RABiTPy:
                    </p>
                    <div className="grid md:grid-cols-2 gap-6 text-sm">
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <h4 className="font-bold mb-2">Flavobacterium johnsoniae</h4>
                        <ul className="space-y-1">
                          <li>• Quỹ đạo phức tạp, nhiều thay đổi hướng</li>
                          <li>• RABiTPy theo dõi chính xác các điểm uốn</li>
                          <li>• Độ lệch Δx, Δy &lt; 1.5 μm trong hầu hết các khung hình</li>
                        </ul>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-lg">
                        <h4 className="font-bold mb-2">Pseudomonas aeruginosa</h4>
                        <ul className="space-y-1">
                          <li>• Quỹ đạo tương đối thẳng</li>
                          <li>• Khớp hoàn hảo với theo dõi thủ công</li>
                          <li>• Độ lệch Δx, Δy &lt; 1.0 μm</li>
                        </ul>
                      </div>
                    </div>
                    <div className="bg-primary/5 border-l-4 border-primary p-4 mt-4">
                      <p className="font-semibold mb-1">Kết luận:</p>
                      <p className="text-muted-foreground text-sm">
                        RABiTPy đạt độ chính xác cao với độ lệch trung bình &lt; 1.5 μm so với theo dõi thủ công, đáp
                        ứng yêu cầu cho nghiên cứu khoa học về vi sinh vật.
                      </p>
                    </div>
                  </div>
                </Card>
              </section>

              {/* Features */}
              <section id="features">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <Zap className="w-8 h-8 text-primary" />
                  Tính Năng Nổi Bật
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Card className="p-6">
                    <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <Brain className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Ba Phương Pháp Phát Hiện</h3>
                    <p className="text-sm text-muted-foreground">
                      Lựa chọn giữa Mạng Nơ-ron, Ngưỡng Thích Ứng, hoặc Ngưỡng Thuật Toán tùy theo nhu cầu
                    </p>
                  </Card>

                  <Card className="p-6">
                    <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <Activity className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Theo Dõi Tự Động</h3>
                    <p className="text-sm text-muted-foreground">
                      Tự động kết nối các đối tượng phát hiện qua các khung hình để tạo quỹ đạo hoàn chỉnh
                    </p>
                  </Card>

                  <Card className="p-6">
                    <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <BarChart3 className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Phân Tích Toàn Diện</h3>
                    <p className="text-sm text-muted-foreground">
                      Trích xuất 20+ tham số bao gồm vận tốc, MSD, góc quay, tỷ lệ khung hình, và nhiều hơn nữa
                    </p>
                  </Card>

                  <Card className="p-6">
                    <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <Target className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Hỗ Trợ Đa Loài</h3>
                    <p className="text-sm text-muted-foreground">
                      Được kiểm nghiệm với 5+ loài vi khuẩn có hình thái và hành vi chuyển động khác nhau
                    </p>
                  </Card>

                  <Card className="p-6">
                    <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <Code className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Mã Nguồn Mở</h3>
                    <p className="text-sm text-muted-foreground">
                      Được viết bằng Python với tài liệu đầy đủ và sẵn sàng cho cộng đồng nghiên cứu
                    </p>
                  </Card>

                  <Card className="p-6">
                    <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <CheckCircle className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Độ Chính Xác Cao</h3>
                    <p className="text-sm text-muted-foreground">
                      Độ lệch trung bình &lt; 1.5 μm so với theo dõi thủ công, phù hợp cho nghiên cứu khoa học
                    </p>
                  </Card>
                </div>
              </section>
            </TabsContent>

            {/* Tab 2: Code Walkthrough */}
            <TabsContent value="walkthrough" className="space-y-8">
              {/* Video Demo */}
              <section id="video" className="mb-20 scroll-mt-24">
                <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
                  <Play className="w-8 h-8 text-primary" />
                  Video Mẫu
                </h2>
                <Card className="p-8">
                  <p className="text-muted-foreground mb-6 text-base leading-relaxed">
                    Đây là video mẫu làm nguồn để công cụ này thực hiện quy trình phát hiện, phân đoạn và theo dõi vi
                    khuẩn bằng RABiTPy.
                  </p>
                  <div className="aspect-video w-full bg-black rounded-lg overflow-hidden">
                    <video controls className="w-full h-full">
                      <source src="/images/sample.mp4" type="video/mp4" />
                      Trình duyệt của bạn không hỗ trợ video.
                    </video>
                  </div>
                </Card>
              </section>

              {/* Walkthrough Content */}
              <section id="walkthrough">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <BookOpen className="w-8 h-8 text-primary" />
                  Hướng Dẫn Chi Tiết
                </h2>

                {/* Introduction */}
                <Card className="p-8 mb-6">
                  <h3 className="text-2xl font-bold mb-4">Giới Thiệu</h3>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      <strong>RABiTPy (Rapid Artificially Intelligent Bacterial Tracker)</strong> là một gói phần mềm
                      toàn diện được thiết kế để theo dõi và phân tích chuyển động của vi sinh vật trong các tệp video
                      hoặc chuỗi ảnh timelapse. Gói này cung cấp các công cụ để tải tệp, xác định đối tượng (thông qua
                      phương pháp ngưỡng hoặc AI), theo dõi trong điều kiện đơn giản và đông đúc, và phân tích chuyển
                      động của các sinh vật khác nhau.
                    </p>
                    <div className="bg-primary/5 border-l-4 border-primary p-4 my-4">
                      <h4 className="font-bold mb-2">Tính Năng Chính:</h4>
                      <ul className="space-y-2 text-sm list-disc list-inside">
                        <li>
                          <strong>Capture (Thu Nạp):</strong> Tải tệp video hoặc chuỗi hình ảnh và chuyển đổi thành
                          khung hình
                        </li>
                        <li>
                          <strong>Identify (Nhận Diện):</strong> Phát hiện và nhận diện vi khuẩn bằng ngưỡng hoặc
                          masking dựa trên AI
                        </li>
                        <li>
                          <strong>Tracker (Theo Dõi):</strong> Theo dõi các sinh vật đã được nhận diện qua các khung
                          hình, nối các track, áp dụng bộ lọc để giữ lại các track có ý nghĩa
                        </li>
                        <li>
                          <strong>Stats (Thống Kê):</strong> Phân tích quỹ đạo sinh vật để tính toán vận tốc, mẫu chuyển
                          động, độ lệch bình phương trung bình và các chỉ số khác
                        </li>
                      </ul>
                    </div>
                  </div>
                </Card>

                {/* Installation */}
                <Card className="p-8 mb-6">
                  <h3 className="text-2xl font-bold mb-4">Hướng Dẫn Cài Đặt</h3>
                  <div className="prose prose-sm max-w-none">
                    <div className="bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amber-500 p-4 mb-4">
                      <p className="font-bold text-amber-800 dark:text-amber-200 mb-1">⚠️ Quan Trọng:</p>
                      <p className="text-amber-700 dark:text-amber-300 text-sm">
                        Đảm bảo rằng Python phiên bản 3.10.11 đã được cài đặt, vì đây là yêu cầu để gói này hoạt động
                        chính xác.
                      </p>
                    </div>

                    <p className="text-muted-foreground mb-4">
                      Để cài đặt gói Python này, vui lòng sử dụng pip installer. Dưới đây là các lệnh cần thiết để thực
                      thi trước khi sử dụng.
                    </p>

                    <div className="space-y-4">
                      <div>
                        <p className="font-semibold mb-2">Bước 1: Cài đặt gói RABiTPy</p>
                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto">
                          <pre>%pip install RABiTPy</pre>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2 italic">
                          💡 Giải thích: Lệnh này sử dụng pip (Python package installer) để tải và cài đặt gói RABiTPy
                          từ kho PyPI. Ký hiệu % cho phép chạy lệnh shell trực tiếp trong Jupyter notebook.
                        </p>
                      </div>

                      <div>
                        <p className="font-semibold mb-2">Bước 2: Cài đặt Omnipose (phiên bản tùy chỉnh)</p>
                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto">
                          <pre>{`%pip install git+https://github.com/kevinjohncutler/omnipose.git@63045b1af0d52174dee7ff18e`}</pre>
                        </div>
                        <p className="text-sm text-muted-foreground mt-2 italic">
                          💡 Giải thích: Gói RABiTPy phụ thuộc vào Omnipose - một mô hình AI phân đoạn tế bào. Phiên bản
                          hosted không đáp ứng yêu cầu, nên cần cài đặt từ commit cụ thể trên GitHub để đảm bảo tương
                          thích.
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Step 0: Import Libraries */}
                <Card className="p-8 mb-6">
                  <h3 className="text-2xl font-bold mb-4">Bước 0: Import Thư Viện</h3>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Để bắt đầu, chúng ta cần tải tất cả các thư viện cần thiết vào notebook. Đây là các module chính
                      của RABiTPy và các hằng số (constants) được định nghĩa sẵn.
                    </p>

                    <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                      <pre>{`# Importing all the necessary modules from the package
from RABiTPy import Capture, Identify, Stats, Tracker

# Importing all the necessary constants
from RABiTPy.constants import AvailableOperations, AvailableProps, PropsThreshold 

# Matplotlib settings for better visualization
%matplotlib inline`}</pre>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4 mt-4">
                      <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">📚 Giải Thích Chi Tiết:</p>
                      <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                        <li>
                          <strong>Capture:</strong> Class để thu nạp video hoặc hình ảnh, chuyển đổi thành frames (khung
                          hình)
                        </li>
                        <li>
                          <strong>Identify:</strong> Class để nhận diện và phát hiện vi khuẩn trong các frames
                        </li>
                        <li>
                          <strong>Tracker:</strong> Class để theo dõi chuyển động của vi khuẩn qua các frames
                        </li>
                        <li>
                          <strong>Stats:</strong> Class để tính toán và phân tích thống kê chuyển động
                        </li>
                        <li>
                          <strong>AvailableOperations:</strong> Enum chứa các phép toán so sánh (GREATER_THAN,
                          LESS_THAN, etc.)
                        </li>
                        <li>
                          <strong>AvailableProps:</strong> Enum chứa các thuộc tính vùng (AREA, CENTROID, LABEL, etc.)
                        </li>
                        <li>
                          <strong>PropsThreshold:</strong> Type định nghĩa cấu trúc cho điều kiện lọc thuộc tính
                        </li>
                        <li>
                          <strong>%matplotlib inline:</strong> Lệnh magic của Jupyter để hiển thị biểu đồ trực tiếp
                          trong notebook
                        </li>
                      </ul>
                    </div>
                  </div>
                </Card>

                {/* Step 1: Capture */}
                <Card className="p-8 mb-6">
                  <h3 className="text-2xl font-bold mb-4">Bước 1: Capture (Thu Nạp Video)</h3>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Class này chịu trách nhiệm thu nạp video hoặc khung hình từ ảnh và chuẩn bị cho các bước xử lý
                      tiếp theo. Trước khi tiếp tục, hãy đảm bảo bạn có một thư mục làm việc được chỉ định. Nếu không
                      chỉ định, gói sẽ tự động tạo thư mục tên 'input_files'.
                    </p>

                    <div className="space-y-6">
                      {/* Initialize Capture */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">1.1. Khởi Tạo Capture Object</h4>
                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Initialize the capture object
# This makes a directory called 'input_files' in the current working directory
capture = Capture()`}</pre>
                        </div>
                        <p className="text-sm text-muted-foreground italic mb-3">
                          💡 Khi không truyền tham số, hàm tạo (constructor) sẽ tự động tạo thư mục 'input_files' trong
                          thư mục hiện tại làm working directory. Tất cả input/output files sẽ được lưu trong thư mục
                          này.
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# For an existing directory, you can pass the path to the directory as an argument
capture = Capture('PATH_TO_FOLDER')`}</pre>
                        </div>
                        <p className="text-sm text-muted-foreground italic">
                          💡 Nếu bạn đã có thư mục sẵn, có thể truyền đường dẫn vào để sử dụng làm working directory.
                          Tất cả input/output files sẽ được lưu trong thư mục này.
                        </p>
                      </div>

                      {/* Load Video */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">1.2. Tải Video</h4>
                        <p className="text-muted-foreground mb-3">
                          Sau khi chỉ định thư mục, bạn có thể cung cấp tên tệp video cho hàm, nó sẽ xác minh xem tệp có
                          tồn tại hay không. Hàm hỗ trợ nhiều định dạng video: AVI, MP4, MPEG, MKV và các định dạng
                          khác.
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Capture from video
capture.load_video('sample.avi');`}</pre>
                        </div>

                        <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg border font-mono text-xs mb-3">
                          <pre>{`---------- Video Stats ----------
Video Frame Width: 1440
Video Frame Height: 1080
Frame Rate: 15.0 FPS
Total Frames: 600.0 frames
Video Duration (s): 40.0
---------------------------------
Video file loaded successfully: input_files/sample.avi`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">📊 Thông Tin Video:</p>
                          <ul className="space-y-1 text-sm text-blue-700 dark:text-blue-300">
                            <li>
                              <strong>Frame Width/Height:</strong> Kích thước khung hình (pixels)
                            </li>
                            <li>
                              <strong>Frame Rate:</strong> Số khung hình mỗi giây (FPS)
                            </li>
                            <li>
                              <strong>Total Frames:</strong> Tổng số khung hình trong video
                            </li>
                            <li>
                              <strong>Duration:</strong> Thời lượng video tính bằng giây
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* Process Frames */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">1.3. Xử Lý Video Thành Frames</h4>
                        <p className="text-muted-foreground mb-3">
                          Sau khi tệp được xác minh, bạn có thể trích xuất các frames. Các tham số quan trọng cần cung
                          cấp:
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Process video into frames and store them in a directory named 'frames'
frames = capture.process_video_into_frames(
    pixel_scale_factor=0.166666, 
    scale_units='um', 
    is_store_video_frames=True, 
    store_images_path='frames'
)`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">🔧 Giải Thích Tham Số:</p>
                          <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                            <li>
                              <strong>pixel_scale_factor=0.166666:</strong> Hệ số chuyển đổi từ pixel sang đơn vị thực
                              tế (ví dụ: 1 pixel = 0.166666 micromet). Giá trị này phụ thuộc vào độ phóng đại của kính
                              hiển vi.
                            </li>
                            <li>
                              <strong>scale_units='um':</strong> Đơn vị đo lường (um = micromet/micrometer). Các đơn vị
                              khác có thể là 'mm', 'cm', 'nm'.
                            </li>
                            <li>
                              <strong>is_store_video_frames=True:</strong> Lưu tất cả các frames ra file ảnh riêng lẻ để
                              có thể xem lại sau.
                            </li>
                            <li>
                              <strong>store_images_path='frames':</strong> Đường dẫn thư mục con (trong input_files) để
                              lưu các frames.
                            </li>
                          </ul>
                        </div>

                        <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg border font-mono text-xs mt-3">
                          <pre>{`Frame capture progress: 100%|█████████████████| 600/600 [00:29<00:00, 20.37it/s]
600 frame(s) captured successfully for the video FPS: 15.0 to the folder: input_files/frames
Processed video into frames successfully with pixel scale factor: 0.166666 um`}</pre>
                        </div>
                      </div>

                      {/* Alternative: Load Images */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">1.4. Phương Pháp Thay Thế: Tải Hình Ảnh Riêng Lẻ</h4>
                        <p className="text-muted-foreground mb-3">
                          Ngoài cách tải từ video, bạn có thể tải trực tiếp từ thư mục chứa các hình ảnh riêng lẻ:
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`capture.load_images_as_frames(
    'frames', 
    capture_speed_in_fps=15, 
    pixel_scale_factor=0.166666, 
    scale_units='um'
)`}</pre>
                        </div>
                        <p className="text-sm text-muted-foreground italic mb-3">
                          💡 Hàm này cho phép bạn chỉ định thư mục chứa frames cùng với các tham số như tốc độ capture
                          (FPS), pixel scale factor và scale units.
                        </p>

                        <div className="bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amber-500 p-4">
                          <p className="font-bold text-amber-800 dark:text-amber-200 mb-1">⚠️ Lưu Ý Quan Trọng:</p>
                          <p className="text-amber-700 dark:text-amber-300 text-sm">
                            Hình ảnh được đọc theo thứ tự alphanumeric (chữ cái và số). Để đảm bảo thứ tự chính xác,
                            khuyến nghị sử dụng tên file có zero-padding (ví dụ: img_0001.tif, img_0002.tif, ...,
                            img_0100.tif) thay vì img1.tif, img2.tif.
                          </p>
                        </div>
                      </div>

                      {/* Alternative: Load TIFF Stack */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">1.5. Phương Pháp Thay Thế: Tải TIFF Stack</h4>
                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`frames = capture.load_tiff_images_as_frames(
    file_name='FJ.tif',
    pixel_scale_factor=0.166, 
    scale_units='um', 
    is_store_video_frames=True, 
    store_images_path='frames'
)`}</pre>
                        </div>
                        <p className="text-sm text-muted-foreground italic">
                          💡 Hàm này cho phép tải file TIFF stack (file TIFF chứa nhiều layers/frames) - định dạng phổ
                          biến trong imaging khoa học.
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Step 2: Identify */}
                <Card className="p-8 mb-6">
                  <h3 className="text-2xl font-bold mb-4">Bước 2: Identify (Nhận Diện Vi Khuẩn)</h3>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Trong bước này, chúng ta áp dụng các phương pháp ngưỡng (thresholding) hoặc AI để phát hiện các tế
                      bào có trong mỗi frame đã tải trước đó. Để khởi tạo class Identify, bạn phải truyền vào object
                      Capture đã được tạo ở bước trước.
                    </p>

                    <div className="space-y-6">
                      {/* Initialize Identify */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">2.1. Khởi Tạo Identify Object</h4>
                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Initialize the identify object with the capture object
identify = Identify(capture_frame_object=capture)`}</pre>
                        </div>
                        <p className="text-sm text-muted-foreground italic">
                          💡 Object Identify nhận vào capture object để truy cập frames và metadata (pixel scale, scale
                          units) đã được xử lý từ bước Capture.
                        </p>
                      </div>

                      {/* Show Frames */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">2.2. Hiển Thị Frames Gốc</h4>
                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Display the original frames
identify.show_frames(
    images_to_show_count=5, 
    images_per_row=5, 
    use_gray_cmap=True
)`}</pre>
                        </div>
                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">🎨 Giải Thích Tham Số:</p>
                          <ul className="space-y-1 text-sm text-blue-700 dark:text-blue-300">
                            <li>
                              <strong>images_to_show_count=5:</strong> Hiển thị 5 frames được chọn cách đều nhau từ toàn
                              bộ video
                            </li>
                            <li>
                              <strong>images_per_row=5:</strong> Sắp xếp 5 ảnh trên mỗi hàng
                            </li>
                            <li>
                              <strong>use_gray_cmap=True:</strong> Sử dụng colormap grayscale (thang màu xám) để hiển
                              thị
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* Generic-based Detection */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">2.3. Phát Hiện Dựa Trên Generic (Non-AI)</h4>
                        <p className="text-muted-foreground mb-3">
                          Phần này giới thiệu các phương pháp phát hiện dựa trên ngưỡng grayscale (không dùng AI) được
                          gói này hỗ trợ để cải thiện khả năng hiển thị của vi sinh vật trong frames. Quá trình này sẽ
                          giúp phân biệt sinh vật rõ ràng hơn bằng cách điều chỉnh giá trị cường độ pixel.
                        </p>

                        <div className="bg-primary/5 border-l-4 border-primary p-4 mb-4">
                          <p className="font-semibold mb-2">Ba Phương Pháp Thresholding:</p>
                          <ul className="space-y-1 text-sm list-disc list-inside">
                            <li>Manual Thresholding (Ngưỡng Thủ Công)</li>
                            <li>Algorithm-based Thresholding (Ngưỡng Dựa Trên Thuật Toán - sử dụng scikit-learn)</li>
                            <li>Adaptive Gaussian Thresholding (Ngưỡng Gaussian Thích Ứng - sử dụng OpenCV)</li>
                          </ul>
                        </div>

                        <div className="bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amber-500 p-4">
                          <p className="font-bold text-amber-800 dark:text-amber-200 mb-1">⚠️ Lưu Ý:</p>
                          <p className="text-amber-700 dark:text-amber-300 text-sm">
                            Chỉ chọn MỘT phương pháp trong ba phương pháp trên để có kết quả tốt nhất.
                          </p>
                        </div>
                      </div>

                      {/* Method 1: Manual Thresholding */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">2.3.1. Manual Thresholding (Ngưỡng Thủ Công)</h4>
                        <p className="text-muted-foreground mb-3">
                          Trong phương pháp này, bạn tự đặt giá trị ngưỡng giữa 0 và 1. Sau khi áp dụng, bạn có thể xem
                          frames để quan sát sinh vật trở nên rõ ràng hơn như thế nào.
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Apply manual grayscale thresholding
identify.apply_grayscale_thresholding(
    threshold=0.3, 
    is_update_frames=True
)
identify.show_frames(
    images_to_show_count=5, 
    images_per_row=5, 
    use_gray_cmap=True
)`}</pre>
                        </div>

                        <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg border font-mono text-xs mb-3">
                          <pre>{`Applying grayscale thresholding: 100%|███████| 600/600 [00:04<00:00, 122.13it/s]
Threshold applied successfully.`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">💡 Mẹo:</p>
                          <p className="text-sm text-blue-700 dark:text-blue-300">
                            <strong>threshold=0.3:</strong> Giá trị ngưỡng từ 0 đến 1. Pixels có giá trị {">"} 0.3 sẽ
                            được giữ lại (trắng), còn lại sẽ thành đen. Tùy thuộc vào chất lượng ảnh và độ tương phản,
                            bạn có thể điều chỉnh giá trị này. Qua thử nghiệm, ngưỡng tốt nhất cho ảnh mẫu là 0.52.
                          </p>
                          <p className="text-sm text-blue-700 dark:text-blue-300 mt-2">
                            <strong>is_update_frames=True:</strong> Cập nhật frames trong bộ nhớ với kết quả sau khi áp
                            dụng ngưỡng, thay vì tạo bản sao mới.
                          </p>
                        </div>
                      </div>

                      {/* Method 2: Algorithm-Based Thresholding */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">
                          2.3.2. Algorithm-Based Thresholding (Ngưỡng Thuật Toán)
                        </h4>
                        <p className="text-muted-foreground mb-3">
                          Để có cách tiếp cận tự động hơn, bạn có thể sử dụng phương pháp này. Các thuật toán có sẵn:
                          'isodata', 'li', 'mean', 'minimum', 'otsu', 'triangle', 'yen'.
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Try algo based thresholding
identify.try_all_algorithm_based_thresholding(frame_index=0)`}</pre>
                        </div>

                        <p className="text-sm text-muted-foreground italic mb-3">
                          💡 Hàm này sẽ áp dụng tất cả 7 thuật toán lên frame chỉ định (frame_index=0 là frame đầu tiên)
                          và hiển thị kết quả để bạn so sánh và chọn thuật toán phù hợp nhất.
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Apply algo based grayscale thresholding
identify.apply_algorithm_based_thresholding(
    algorithm='yen', 
    is_color_inverse=True, 
    is_update_frames=True
)
identify.show_frames(
    images_to_show_count=5, 
    images_per_row=5, 
    use_gray_cmap=True
)`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">🔍 Giải Thích Tham Số:</p>
                          <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                            <li>
                              <strong>algorithm='yen':</strong> Thuật toán Yen - hiệu quả cho ảnh có phân bố cường độ
                              không đồng đều. Các thuật toán khác như 'otsu' phổ biến cho ảnh bimodal (2 đỉnh rõ ràng).
                            </li>
                            <li>
                              <strong>is_color_inverse=True:</strong> Đảo ngược màu. Gói này hoạt động tốt nhất với đối
                              tượng sáng trên nền tối. Nếu video của bạn có đối tượng tối trên nền sáng, set True để đảo
                              màu.
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* Method 3: Adaptive Gaussian Thresholding */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">
                          2.3.3. Adaptive Gaussian Thresholding (Ngưỡng Gaussian Thích Ứng)
                        </h4>
                        <p className="text-muted-foreground mb-3">
                          Adaptive Gaussian Thresholding điều chỉnh giá trị ngưỡng động dựa trên biến thiên cường độ
                          pixel cục bộ trong frame. Phương pháp này hiệu quả cho ảnh có điều kiện ánh sáng và độ tương
                          phản thay đổi.
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Apply Gaussian adaptive thresholding
identify.apply_gaussian_adaptive_thresholding(
    block_size = 11, 
    c = 5, 
    is_color_inverse = True, 
    is_update_frames = True
)
identify.show_frames(
    images_to_show_count=5, 
    images_per_row=5, 
    use_gray_cmap=True
)`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">🧮 Giải Thích Tham Số:</p>
                          <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                            <li>
                              <strong>block_size=11:</strong> Kích thước vùng cục bộ (block) được sử dụng để tính ngưỡng
                              cho mỗi pixel. Phải là số lẻ. Giá trị lớn hơn tạo ra ngưỡng mượt mà hơn, giá trị nhỏ hơn
                              nhạy cảm hơn với chi tiết.
                            </li>
                            <li>
                              <strong>c=5:</strong> Hằng số được trừ khỏi mean (trung bình) của vùng cục bộ. Giúp điều
                              chỉnh ngưỡng - giá trị lớn hơn tạo ra ít pixel trắng hơn, giá trị nhỏ hơn tạo nhiều pixel
                              trắng hơn.
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* AI-based Detection */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">2.4. Phát Hiện Dựa Trên AI (Omnipose)</h4>
                        <p className="text-muted-foreground mb-3">
                          Trong trường hợp thresholding không dẫn đến phát hiện rõ ràng của tế bào, RABiTPy cho phép
                          thực hiện phát hiện dựa trên AI. Chúng ta có thể tạo một biến 'identify_pose' mới và cải thiện
                          kết quả bằng thuật toán ước lượng pose (pose estimation) đã được huấn luyện trước trên dataset
                          đa dạng về vi khuẩn.
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`identify_pose = Identify(capture_frame_object=capture)
identify_pose.initialize_omnipose_model(
    model_name='bact_phase_omni', 
    use_gpu=True, 
    params = {
        'channels':[0, 0], # always define this with the model
        'rescale': None, # upscale or downscale your images, None = no rescaling 
        'mask_threshold': -2, # erode or dilate masks with higher or lower values between -5 and 5 
        'flow_threshold': 0, # default is .4, but only needed if there are spurious masks to clean up; slows down output
        'transparency': True, # transparency in flow output
        'omni': True, # we can turn off Omnipose mask reconstruction, not advised 
        'cluster': True, # use DBSCAN clustering
        'resample': True, # whether or not to run dynamics on rescaled grid or original grid 
        'verbose': False, # turn on if you want to see more output 
        'tile': False, # average the outputs from flipped (augmented) images; slower, usually not needed 
        'niter': None, # default None lets Omnipose calculate # of Euler iterations (usually <20) but you can tune it for over/under segmentation 
        'augment': False, # Can optionally rotate the image and average network outputs, usually not needed 
    }
)`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4 mb-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">
                            🤖 Giải Thích Tham Số Omnipose:
                          </p>
                          <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                            <li>
                              <strong>model_name='bact_phase_omni':</strong> Model được huấn luyện đặc biệt cho ảnh
                              phase contrast của vi khuẩn. Sử dụng model khác nếu có loại ảnh khác (fluorescent,
                              brightfield).
                            </li>
                            <li>
                              <strong>use_gpu=True:</strong> Sử dụng GPU để tăng tốc. Set False nếu không có GPU.
                            </li>
                            <li>
                              <strong>channels=[0, 0]:</strong> Channel configuration - [0,0] cho ảnh grayscale.
                            </li>
                            <li>
                              <strong>mask_threshold=-2:</strong> Kiểm soát độ co/giãn của mask. Giá trị âm (-5 đến 0)
                              làm mask co lại, giá trị dương (0 đến 5) làm giãn ra.
                            </li>
                            <li>
                              <strong>cluster=True:</strong> Sử dụng DBSCAN clustering để phân tách các tế bào dính
                              nhau.
                            </li>
                            <li>
                              <strong>resample=True:</strong> Chạy dynamics trên lưới gốc thay vì lưới rescaled - giúp
                              tăng độ chính xác.
                            </li>
                          </ul>
                        </div>

                        <p className="text-muted-foreground mb-3">Để xem các model Omnipose khả dụng, sử dụng:</p>
                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`identify.get_possible_omnipose_model_names()`}</pre>
                        </div>

                        <p className="text-muted-foreground mb-3">
                          Tiếp theo, áp dụng Omnipose lên các frames. Lưu ý rằng quá trình này có thể mất thời gian đáng
                          kể tùy thuộc vào độ phức tạp của video, thời lượng và hiệu năng thiết bị của bạn.
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Apply Omnipose model
identify_pose.apply_omnipose_masking(
    batch_size=100, 
    save_masks=True, 
    masks_store_path='masks', 
    is_update_frames=True
)`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">⚙️ Giải Thích Tham Số:</p>
                          <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                            <li>
                              <strong>batch_size=100:</strong> Số frames xử lý trong mỗi batch. Giá trị lớn hơn sử dụng
                              nhiều RAM hơn nhưng nhanh hơn. Giảm giá trị nếu gặp lỗi out of memory.
                            </li>
                            <li>
                              <strong>save_masks=True:</strong> Lưu mask kết quả ra file để có thể xem lại hoặc phân
                              tích sau.
                            </li>
                            <li>
                              <strong>masks_store_path='masks':</strong> Đường dẫn thư mục để lưu masks.
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* Feature Scoping */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">2.5. Feature Scoping (Trích Xuất Đặc Trưng)</h4>
                        <p className="text-muted-foreground mb-3">
                          Trong bước tiếp theo, chúng ta sẽ tạo các thuộc tính vùng (region properties) cho frames để
                          xác định các hạt (particles) trong mỗi frame và các đặc trưng của chúng như: AREA (diện tích),
                          CENTROID (tâm), MAJOR_AXIS_LENGTH (độ dài trục chính), MINOR_AXIS_LENGTH (độ dài trục phụ).
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`identify = identify_pose 

# Specify the properties you want to view
view_props = [
    AvailableProps.LABEL, # Label is mandatory for the region properties
    AvailableProps.AREA,
    AvailableProps.CENTROID,
    AvailableProps.MAJOR_AXIS_LENGTH,
    AvailableProps.MINOR_AXIS_LENGTH
]

# Generate region properties for the frames and store them in a DataFrame
region_props_df = identify.generate_region_props_to_dataframe(view_props)

# Display the DataFrame
region_props_df`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">
                            📊 Giải Thích Region Properties:
                          </p>
                          <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                            <li>
                              <strong>LABEL:</strong> ID duy nhất cho mỗi vùng/particle trong frame. Bắt buộc phải có.
                            </li>
                            <li>
                              <strong>AREA:</strong> Diện tích của vùng tính bằng số pixels.
                            </li>
                            <li>
                              <strong>CENTROID:</strong> Tọa độ tâm (centroid_x, centroid_y) của vùng - là trung tâm
                              khối lượng của vùng.
                            </li>
                            <li>
                              <strong>MAJOR_AXIS_LENGTH:</strong> Độ dài trục chính (dài nhất) của ellipse khớp với
                              vùng.
                            </li>
                            <li>
                              <strong>MINOR_AXIS_LENGTH:</strong> Độ dài trục phụ (ngắn nhất) của ellipse khớp với vùng.
                            </li>
                          </ul>
                        </div>

                        <p className="text-sm text-muted-foreground mt-4 italic">
                          💡 DataFrame kết quả chứa các thuộc tính này cho TẤT CẢ các particles đã phát hiện trong TẤT
                          CẢ các frames. Mỗi hàng đại diện cho một particle trong một frame cụ thể.
                        </p>
                      </div>

                      {/* Gaussian Fit (Optional) */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">2.6. Gaussian Fit để Tăng Độ Chính Xác (Tùy Chọn)</h4>
                        <p className="text-muted-foreground mb-3">
                          Xác định vị trí centroid chính xác rất quan trọng cho các phân tích downstream như tracking.
                          Thay vì dựa vào intensity-weighted mean (có thể kém tin cậy trong video độ phóng đại thấp khi
                          vi khuẩn có hình tròn hơn), chúng ta sử dụng Gaussian fit cục bộ. Bằng cách áp dụng mô hình
                          Gaussian chỉ lên một vùng nhỏ xung quanh mỗi đặc trưng phát hiện, chúng ta giảm nhiễu và tránh
                          sự can thiệp từ các đối tượng gần, dẫn đến xác định centroid chính xác hơn.
                        </p>

                        <p className="text-muted-foreground mb-3">
                          <strong>Phương Pháp 1: visualize_gaussian_fit_on_a_frame</strong> - Kiểm tra và đánh giá trực
                          quan quá trình Gaussian fitting trên một frame duy nhất:
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`identify.visualize_gaussian_fit_on_a_frame(frame_index=1, fit_window=7)`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4 mb-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">🔬 Cách Hoạt Động:</p>
                          <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                            <li>Hàm sử dụng working frame và region properties đã lưu.</li>
                            <li>
                              Với mỗi đặc trưng phát hiện, một sub-image được trích xuất sử dụng cửa sổ có kích thước
                              fit_window pixels (ví dụ: fit_window=7 tạo vùng 14×14 pixel lấy tâm là đặc trưng).
                            </li>
                            <li>
                              Một Gaussian 2D được fit lên intensity profile trong mỗi sub-image để tính centroid chính
                              xác hơn.
                            </li>
                            <li>
                              Centroids ban đầu (vòng tròn xanh) và centroids chính xác hóa (sao xanh lá) được overlay
                              lên frame hoàn chỉnh.
                            </li>
                          </ul>
                        </div>

                        <p className="text-muted-foreground mb-3">
                          <strong>Phương Pháp 2: optimize_centroids_using_gaussian_fit</strong> - Sau khi hài lòng với
                          kết quả visualization, hàm này xử lý tất cả frames song song để chính xác hóa centroids trên
                          toàn bộ dataset:
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`identify.optimize_centroids_using_gaussian_fit(fit_window=7)`}</pre>
                        </div>

                        <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg border font-mono text-xs mb-3">
                          <pre>{`Processing frames (Parallel): 100%|██████████| 1509/1509 [03:25<00:00, 7.34it/s]
Updating centroids: 100%|██████████| 1509/1509 [02:47<00:00, 9.00it/s]
Centroids optimized successfully using Gaussian fit.`}</pre>
                        </div>

                        <p className="text-sm text-muted-foreground italic">
                          💡 DataFrame region properties nội bộ được cập nhật với các centroids chính xác hóa này, do đó
                          cải thiện độ chính xác của tất cả các phân tích tiếp theo như particle tracking.
                        </p>
                      </div>

                      {/* Apply Filters */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">2.7. Áp Dụng Bộ Lọc (Filters)</h4>
                        <p className="text-muted-foreground mb-3">
                          Bây giờ, chúng ta có thể áp dụng nhiều bộ lọc lên các region properties đã tính toán, chẳng
                          hạn như lọc theo các thuộc tính nhỏ hơn hoặc lớn hơn giá trị chỉ định. Các bộ lọc này có thể
                          được kết hợp sử dụng phép logic 'AND'.
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# importing the list module
from typing import List

# Apply filters on region properties
props_threshold: List[PropsThreshold] = [
    {
        'property': AvailableProps.AREA,               # Property to filter on
        'operation': AvailableOperations.GREATER_THAN, # Operation to perform
        'value': 20                                    # Value to compare with
    }
]

# Apply filters on the generated region properties
filtered_df = identify.apply_filters_on_region_props(
    props_threshold, 
    is_update_dataframes = True
)`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">🔍 Giải Thích Filter:</p>
                          <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                            <li>
                              <strong>property: AvailableProps.AREA:</strong> Thuộc tính để lọc - trong trường hợp này
                              là diện tích.
                            </li>
                            <li>
                              <strong>operation: AvailableOperations.GREATER_THAN:</strong> Phép toán - lớn hơn. Các
                              operation khác: LESS_THAN, EQUAL, NOT_EQUAL.
                            </li>
                            <li>
                              <strong>value: 20:</strong> Giá trị để so sánh - chỉ giữ lại các vùng có diện tích {">"}
                              20 pixels.
                            </li>
                            <li>
                              <strong>Kết hợp nhiều filters:</strong> Các filter được kết hợp với 'AND', nghĩa là chỉ
                              các vùng đáp ứng TẤT CẢ điều kiện mới được giữ lại.
                            </li>
                          </ul>
                        </div>

                        <p className="text-sm text-muted-foreground italic mt-3">
                          💡 Filtering giúp loại bỏ nhiễu (noise) và các artifacts nhỏ, chỉ giữ lại các particles thực
                          sự là vi khuẩn.
                        </p>
                      </div>

                      {/* Feature Plotting */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">2.8. Vẽ Biểu Đồ Centroids</h4>
                        <p className="text-muted-foreground mb-3">
                          Để hoàn tất phân tích, bạn có thể sử dụng hàm plot_centroids để trực quan hóa tính di động
                          (motility) của các biome. Sau đó, lưu kết quả ra file CSV để phân tích thêm hoặc lưu trữ.
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Plot the filtered region properties
identify.plot_centroids(show_time=True)

# Save identified objects to CSV
identify.save_identified_objects_to_csv(output_file_name='identified_objects')`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">📍 Giải Thích:</p>
                          <ul className="space-y-1 text-sm text-blue-700 dark:text-blue-300">
                            <li>
                              <strong>plot_centroids(show_time=True):</strong> Vẽ biểu đồ scatter plot của tất cả
                              centroids qua tất cả frames, với màu sắc biểu thị thời gian. Giúp trực quan hóa nơi vi
                              khuẩn xuất hiện và di chuyển.
                            </li>
                            <li>
                              <strong>save_identified_objects_to_csv:</strong> Lưu toàn bộ DataFrame region properties
                              ra file CSV để phân tích thêm trong Excel, Python, hoặc các công cụ khác.
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Step 3: Tracking */}
                <Card className="p-8 mb-6">
                  <h3 className="text-2xl font-bold mb-4">Bước 3: Tracking (Theo Dõi Quỹ Đạo)</h3>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Trong bước này, chúng ta kết nối các centroids của vi khuẩn với nhau qua các frames để tạo ra quỹ
                      đạo (trajectory) cho mỗi tế bào vi khuẩn. Quá trình này cho phép chúng ta theo dõi chuyển động của
                      từng vi khuẩn theo thời gian, tạo thành một đường đi liên tục hoặc quỹ đạo cho mỗi đối tượng đã
                      nhận diện.
                    </p>

                    <div className="space-y-6">
                      {/* Initialize Tracker */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">3.1. Khởi Tạo Tracker Object</h4>
                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`tracker = Tracker(identify_object=identify)`}</pre>
                        </div>
                        <p className="text-sm text-muted-foreground italic">
                          💡 Tracker nhận vào identify object để truy cập region properties DataFrame chứa thông tin về
                          tất cả các particles đã phát hiện và vị trí centroids của chúng.
                        </p>
                      </div>

                      {/* Link and Filter Particles */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">3.2. Liên Kết và Lọc Particles</h4>
                        <p className="text-muted-foreground mb-3">
                          Để tinh chỉnh thêm quá trình tracking, bạn có thể liên kết các particles qua các frames và áp
                          dụng bộ lọc để đảm bảo chỉ giữ lại các quỹ đạo có liên quan.
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Link particles across frames
tracker.link_particles(
    max_distance=50, 
    max_memory=50, 
    position_columns=['centroid_x', 'centroid_y']
)

# Filter particles to retain only those with a minimum number of frames and displacement
tracker.filter_particles(
    min_frames=500, 
    min_displacement=10, 
    is_update_particles=True
)`}</pre>
                        </div>

                        <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg border font-mono text-xs mb-3">
                          <pre>{`Frame 600: 29 trajectories present.
Successfully linked 78 particles.
After filtering based on min 500 frames: 19 unique particles
After filtering based on min 10 displacement filtering: 14 unique particles`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">🔗 Giải Thích Tracking:</p>
                          <p className="text-sm text-blue-700 dark:text-blue-300 mb-3">
                            <strong>1. Linking Particles (Liên Kết Particles):</strong>
                          </p>
                          <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300 mb-3">
                            <li>
                              <strong>max_distance=50:</strong> Khoảng cách tối đa (pixels) được phép giữa các vị trí
                              particle liên tiếp để chúng được liên kết với nhau trong một quỹ đạo. Nếu particle di
                              chuyển quá xa trong 1 frame, nó được xem là particle khác.
                            </li>
                            <li>
                              <strong>max_memory=50:</strong> Số frames mà một particle có thể "bị quên" (không xuất
                              hiện) và sau đó được liên kết lại nếu nó xuất hiện trở lại trong khoảng cách cho phép. Hữu
                              ích khi particle tạm thời bị che khuất hoặc không phát hiện được.
                            </li>
                            <li>
                              <strong>position_columns=['centroid_x', 'centroid_y']:</strong> Chỉ định các cột đại diện
                              cho tọa độ x và y của centroid để liên kết.
                            </li>
                          </ul>
                          <p className="text-sm text-blue-700 dark:text-blue-300 mb-3">
                            <strong>2. Filtering Particles (Lọc Particles):</strong>
                          </p>
                          <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                            <li>
                              <strong>min_frames=500:</strong> Lọc ra các particles xuất hiện trong ít hơn 500 frames.
                              Giúp loại bỏ các track ngắn/nhiễu.
                            </li>
                            <li>
                              <strong>min_displacement=10:</strong> Lọc ra các particles có displacement (độ dịch
                              chuyển) nhỏ hơn 10 đơn vị, đảm bảo chỉ theo dõi những chuyển động đáng kể. Particles đứng
                              yên bị loại bỏ.
                            </li>
                            <li>
                              <strong>is_update_particles=True:</strong> Cập nhật quỹ đạo particles dựa trên tiêu chí
                              lọc, xóa những quỹ đạo không đáp ứng yêu cầu frames tối thiểu và displacement tối thiểu.
                            </li>
                          </ul>
                        </div>
                      </div>

                      {/* Save Results */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">3.3. Lưu Kết Quả</h4>
                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Save linked dataframes
tracker.save_linked_dataframes(output_file_name='linked_particles')`}</pre>
                        </div>
                        <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg border font-mono text-xs mb-3">
                          <pre>{`Linked dataframes saved to input_files/linked_particles.csv`}</pre>
                        </div>
                        <p className="text-sm text-muted-foreground italic">
                          💡 File CSV này chứa DataFrame với cột 'particle' mới - ID duy nhất cho mỗi quỹ đạo qua tất cả
                          frames. Mỗi hàng vẫn đại diện cho một particle trong một frame, nhưng giờ các hàng được nhóm
                          theo particle ID.
                        </p>
                      </div>

                      {/* Plotting Tracks */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">3.4. Vẽ Biểu Đồ Quỹ Đạo</h4>
                        <p className="text-muted-foreground mb-3">
                          Để trực quan hóa các quỹ đạo từ các góc độ khác nhau, đây là một số hàm có thể giúp bạn hiểu
                          rõ hơn về các chuyển động:
                        </p>

                        <div className="space-y-4">
                          <div>
                            <p className="font-semibold mb-2">1. Vẽ Quỹ Đạo (Plot Trajectories):</p>
                            <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-2">
                              <pre>{`# Plot trajectories using line plot - No labels
tracker.plot_trajectories_using_trackpy()

# Plot trajectories using scatter plot
tracker.sort_and_plot_scatter_of_trajectories()`}</pre>
                            </div>
                            <p className="text-sm text-muted-foreground italic">
                              💡 Line plot hiển thị quỹ đạo như đường liền nét, scatter plot hiển thị từng vị trí như
                              điểm rời rạc. Scatter plot với màu sắc theo thời gian giúp thấy rõ hướng di chuyển.
                            </p>
                          </div>

                          <div>
                            <p className="font-semibold mb-2">
                              2. Trực Quan Hóa Từ Gốc Tọa Độ (Trajectories from Origin):
                            </p>
                            <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-2">
                              <pre>{`# Scatter plot around origin
tracker.visualize_particle_trajectories_from_origin()`}</pre>
                            </div>
                            <p className="text-sm text-muted-foreground italic">
                              💡 Dịch tất cả quỹ đạo về gốc tọa độ (0,0) để so sánh hướng và khoảng cách di chuyển mà
                              không bị ảnh hưởng bởi vị trí ban đầu. Giúp phân tích mẫu chuyển động chung.
                            </p>
                          </div>

                          <div>
                            <p className="font-semibold mb-2">3. Heatmap Chuyển Động (Particle Heatmap):</p>
                            <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-2">
                              <pre>{`# Heatmap of particles
tracker.visualize_particle_heatmap()`}</pre>
                            </div>
                            <p className="text-sm text-muted-foreground italic">
                              💡 Heatmap thể hiện mật độ chuyển động - vùng nào có nhiều vi khuẩn di chuyển qua sẽ có
                              màu nóng hơn. Giúp xác định các vùng hoạt động cao.
                            </p>
                          </div>

                          <div>
                            <p className="font-semibold mb-2">4. Overlay Quỹ Đạo Lên Video (Tracks on Video):</p>
                            <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-2">
                              <pre>{`# Overlay tracks on video
tracker.overlay_tracks_on_video(
    output_video_filename="tracks_overlaid.avi",
    colormap_name="viridis",
    show_labels=True,
    font_scale=1.2
)`}</pre>
                            </div>
                            <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                              <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">🎬 Giải Thích:</p>
                              <ul className="space-y-1 text-sm text-blue-700 dark:text-blue-300">
                                <li>
                                  <strong>output_video_filename:</strong> Tên file video output.
                                </li>
                                <li>
                                  <strong>colormap_name="viridis":</strong> Bảng màu để hiển thị quỹ đạo (viridis,
                                  plasma, jet, rainbow, etc.).
                                </li>
                                <li>
                                  <strong>show_labels=True:</strong> Hiển thị particle ID trên video.
                                </li>
                                <li>
                                  <strong>font_scale=1.2:</strong> Kích thước font cho labels.
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>

                {/* Step 4: Statistics */}
                <Card className="p-8 mb-6">
                  <h3 className="text-2xl font-bold mb-4">Bước 4: Statistics (Thống Kê Phân Tích)</h3>
                  <div className="prose prose-sm max-w-none">
                    <p className="text-muted-foreground mb-4">
                      Trong bước này, tất cả các thống kê liên quan được tính toán. Như các bước trước, bạn cần cung cấp
                      tracker object cho Stat class để thực hiện các tính toán. Sau đó, chúng ta tính vận tốc, áp dụng
                      phân phối chuẩn (normal distribution) lên các giá trị này, và vẽ biểu đồ kết quả.
                    </p>

                    <div className="space-y-6">
                      {/* Initialize Stats */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">4.1. Khởi Tạo Stats Object</h4>
                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Initialize the stats object with the tracker object
stats = Stats(tracker_object=tracker)`}</pre>
                        </div>
                        <p className="text-sm text-muted-foreground italic">
                          💡 Stats object nhận vào tracker object để truy cập dữ liệu quỹ đạo đã được liên kết và lọc.
                        </p>
                      </div>

                      {/* Calculate Speed */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">4.2. Tính Toán và Vẽ Phân Phối Vận Tốc</h4>
                        <p className="text-muted-foreground mb-3">
                          Hàm calculate_speed_and_plot_mean cho phép bạn fit và vẽ biểu đồ phân phối vận tốc của các
                          particles được theo dõi theo thời gian. Fitting được thực hiện trên một tập con dữ liệu được
                          xác định bởi khoảng do người dùng chỉ định hoặc bởi khoảng tin cậy mặc định. Hai biểu đồ được
                          tạo ra:
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# Calculate the speed and plot the mean of the distribution
stats.calculate_speed_and_plot_mean(
    distribution_type='norm', 
    ci_range=(5, 95), 
    bin_size=25, 
    speed_unit='pixels/frame'
)`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">📊 Giải Thích Tham Số:</p>
                          <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                            <li>
                              <strong>distribution_type='norm':</strong> Loại phân phối để fit - 'norm' là phân phối
                              chuẩn (Gaussian). Các loại khác: 'expon' (exponential), 'gamma', etc.
                            </li>
                            <li>
                              <strong>ci_range=(5, 95):</strong> Khoảng tin cậy (confidence interval) để xác định phạm
                              vi dữ liệu cho fitting. (5, 95) nghĩa là chỉ sử dụng 90% dữ liệu ở giữa, loại bỏ 5%
                              outliers ở mỗi đầu.
                            </li>
                            <li>
                              <strong>bin_size=25:</strong> Số bins (cột) trong histogram.
                            </li>
                            <li>
                              <strong>speed_unit='pixels/frame':</strong> Đơn vị vận tốc để hiển thị. Có thể thay bằng
                              'um/s' nếu muốn đơn vị thực tế.
                            </li>
                          </ul>
                        </div>

                        <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg border font-mono text-xs mb-3">
                          <pre>{`Total unique particles: 14
Calculating Speed: 100%|████████████████████████| 14/14 [00:02<00:00, 4.77it/s]
array([2.32193158, 2.48751513, 2.26743283, 2.71330298, 2.43828896,
       0.73543055, 2.21204387, 3.21068678, 2.49264771, 1.829207  ,
       1.38252857, 2.26673108, 2.04686397, 2.01460641])`}</pre>
                        </div>

                        <p className="text-sm text-muted-foreground italic">
                          💡 Mảng kết quả là mean speed (vận tốc trung bình) của từng particle. Hàm cũng tạo ra 2 plots:
                          histogram của toàn bộ speed dataset với fit range được highlight, và plot của fitted
                          distribution với mean speed được đánh dấu.
                        </p>
                      </div>

                      {/* Overall Mean Speed */}
                      <div>
                        <h4 className="font-bold mb-3 text-lg">4.3. Phân Phối Vận Tốc Trung Bình Tổng Thể</h4>
                        <p className="text-muted-foreground mb-3">
                          Chúng ta có thể tính toán phân phối vận tốc trung bình tổng thể và tạo histogram visualization
                          để hiểu rõ hơn về phân phối vận tốc. Ngoài ra, các vận tốc trung bình có thể được lưu vào file
                          CSV để phân tích thêm hoặc lưu trữ.
                        </p>

                        <div className="bg-black text-green-400 p-4 rounded-lg border-2 border-primary/20 shadow-lg font-mono text-sm overflow-x-auto mb-3">
                          <pre>{`# plot the overall mean speed distribution
stats.plot_overall_mean_speed_distribution(
    bins=10, 
    speed_unit='(pixels/frame)'
)

# Save the mean speeds to a CSV file
stats.save_mean_speeds(filename='mean_speeds')`}</pre>
                        </div>

                        <div className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg border font-mono text-xs mb-3">
                          <pre>{`Mean speeds saved to input_files/mean_speeds.csv`}</pre>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-950/30 border-l-4 border-blue-500 p-4">
                          <p className="font-bold text-blue-800 dark:text-blue-200 mb-2">📈 Ý Nghĩa:</p>
                          <p className="text-sm text-blue-700 dark:text-blue-300">
                            <strong>plot_overall_mean_speed_distribution:</strong> Vẽ histogram của mean speeds của TẤT
                            CẢ các particles. Giúp thấy được phân bố tổng thể - có bao nhiêu particles di chuyển nhanh,
                            chậm, hay trung bình. File CSV mean_speeds chứa mean speed của từng individual particle để
                            phân tích chi tiết.
                          </p>
                        </div>
                      </div>

                      {/* Conclusion */}
                      <div className="bg-primary/5 border-l-4 border-primary p-4">
                        <p className="font-semibold mb-2">🎯 Kết Luận:</p>
                        <p className="text-sm text-muted-foreground">
                          Cuối cùng, chúng ta có thể thấy vận tốc trung bình của các particles trong video. Đây chỉ là
                          một ví dụ đơn giản về cách bạn có thể sử dụng gói RABiTPy để phân tích videos của vi sinh vật.
                          Bạn có thể tùy chỉnh thêm phân tích bằng cách thay đổi các tham số và các hàm được sử dụng
                          trong gói.
                        </p>
                      </div>

                      {/* Additional Resources */}
                      <div className="bg-muted/50 rounded-lg p-4 mt-4">
                        <p className="font-bold mb-2">📚 Notebooks Bổ Sung Cho Các Use Cases Khác:</p>
                        <ul className="space-y-1 text-sm list-disc list-inside">
                          <li>Kết hợp các Linked Dataframes để có quỹ đạo của chúng với nhau</li>
                          <li>Xử lý Video Dual Channel (hai kênh)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </Card>
              </section>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-8 px-4">
        <div className="container mx-auto max-w-5xl text-center text-sm text-muted-foreground">
          <p>RABiTPy - Khung Phát Triển Phát Hiện, Phân Đoạn và Theo Dõi Vi Khuẩn</p>
          <p className="mt-2">
            Được phát triển để tự động hóa phân tích chuyển động vi sinh vật trong nghiên cứu khoa học
          </p>
          <p className="mt-2">
            © [2025] [NGUYEN ANH]. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
