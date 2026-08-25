"""
Gemini API client wrapper.
Model & temperature mapping sesuai instruction.md section 4.
"""
import google.generativeai as genai

from app.core.config import settings

genai.configure(api_key=settings.gemini_api_key)

MODEL_CONFIG = {
    "chat": {"model": settings.gemini_chat_model, "temperature": 0.7, "max_output_tokens": 1024},
    "categorization": {"model": settings.gemini_chat_model, "temperature": 0.0, "max_output_tokens": 32},
    "monthly_report": {"model": settings.gemini_report_model, "temperature": 0.5, "max_output_tokens": 2048},
    "anomaly_explain": {"model": settings.gemini_chat_model, "temperature": 0.3, "max_output_tokens": 128},
    "goal_coaching": {"model": settings.gemini_chat_model, "temperature": 0.5, "max_output_tokens": 256},
}


def generate(use_case: str, prompt: str) -> str:
    """
    Generic text generation call. use_case must be a key in MODEL_CONFIG
    to apply the correct model & temperature per instruction.md.
    """
    config = MODEL_CONFIG[use_case]
    model = genai.GenerativeModel(config["model"])
    response = model.generate_content(
        prompt,
        generation_config=genai.types.GenerationConfig(
            temperature=config["temperature"],
            max_output_tokens=config["max_output_tokens"],
        ),
    )
    return response.text.strip()
