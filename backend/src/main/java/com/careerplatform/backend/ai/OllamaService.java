package com.careerplatform.backend.ai;

import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;
import lombok.RequiredArgsConstructor;

@Service
public class OllamaService {

    private final WebClient webClient;

    public OllamaService() {
        this.webClient = WebClient.builder()
                .baseUrl("http://localhost:11434")
                .build();
    }

    public String analyzeCV(String cvText) {
        String prompt = """
                Aşağıdaki CV metnini analiz et ve şunları döndür:
                
                1. GÜÇLÜ YÖNLER: CV'deki en güçlü 3 beceri veya deneyim
                2. GELİŞTİRİLECEK ALANLAR: Eksik veya geliştirilebilecek 2 alan
                3. İŞ ÖNERİLERİ: Bu profile uygun 5 iş pozisyonu öner (pozisyon adı ve neden uygun olduğunu açıkla)
                4. GENEL PUAN: CV'yi 10 üzerinden puanla ve kısa açıkla
                
                CV METNİ:
                """ + cvText;

        OllamaRequest request = new OllamaRequest("llama3.2", prompt, false);

        OllamaResponse response = webClient.post()
                .uri("/api/generate")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(OllamaResponse.class)
                .block();

        return response != null ? response.getResponse() : "Analiz yapılamadı";
    }

    @Data
    static class OllamaRequest {
        private String model;
        private String prompt;
        private boolean stream;

        public OllamaRequest(String model, String prompt, boolean stream) {
            this.model = model;
            this.prompt = prompt;
            this.stream = stream;
        }
    }

    @Data
    static class OllamaResponse {
        @JsonProperty("response")
        private String response;
    }
}