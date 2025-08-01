import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const FlashCards = () => {
  const { language } = useParams();
  const [currentCard, setCurrentCard] = useState(0);
  const [showTranslation, setShowTranslation] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  // 30 words for each language with pronunciation, image, example, and translation
  const wordsData = {
    hindi: [
      { word: "नमस्ते", pronunciation: "na-mas-te", meaning: "Hello", example: "नमस्ते, आप कैसे हैं?", image: "🙏" },
      { word: "धन्यवाद", pronunciation: "dhan-ya-vaad", meaning: "Thank you", example: "आपका धन्यवाद", image: "🙏" },
      { word: "पानी", pronunciation: "paa-nee", meaning: "Water", example: "मुझे पानी चाहिए", image: "💧" },
      { word: "खाना", pronunciation: "khaa-naa", meaning: "Food", example: "खाना बहुत स्वादिष्ट है", image: "🍽️" },
      { word: "घर", pronunciation: "ghar", meaning: "Home", example: "मैं घर जा रहा हूँ", image: "🏠" },
      { word: "किताब", pronunciation: "ki-taab", meaning: "Book", example: "यह किताब अच्छी है", image: "📚" },
      { word: "दोस्त", pronunciation: "dost", meaning: "Friend", example: "वह मेरा दोस्त है", image: "👫" },
      { word: "समय", pronunciation: "sa-may", meaning: "Time", example: "समय बहुत कीमती है", image: "⏰" },
      { word: "प्रेम", pronunciation: "prem", meaning: "Love", example: "माँ का प्रेम अनमोल है", image: "❤️" },
      { word: "सूर्य", pronunciation: "soor-ya", meaning: "Sun", example: "सूर्य पूर्व में उगता है", image: "☀️" },
      { word: "चाँद", pronunciation: "chaand", meaning: "Moon", example: "चाँद रात में चमकता है", image: "🌙" },
      { word: "फूल", pronunciation: "phool", meaning: "Flower", example: "यह फूल सुंदर है", image: "🌸" },
      { word: "पेड़", pronunciation: "ped", meaning: "Tree", example: "पेड़ हवा देते हैं", image: "🌳" },
      { word: "बच्चा", pronunciation: "bach-cha", meaning: "Child", example: "बच्चा खेल रहा है", image: "👶" },
      { word: "मां", pronunciation: "maan", meaning: "Mother", example: "मां का प्यार अनमोल है", image: "👩" },
      { word: "पिता", pronunciation: "pi-taa", meaning: "Father", example: "पिता काम पर गए हैं", image: "👨" },
      { word: "स्कूल", pronunciation: "school", meaning: "School", example: "बच्चे स्कूल जाते हैं", image: "🏫" },
      { word: "गाड़ी", pronunciation: "gaa-dee", meaning: "Car", example: "गाड़ी तेज़ चल रही है", image: "🚗" },
      { word: "रंग", pronunciation: "rang", meaning: "Color", example: "यह रंग सुंदर है", image: "🎨" },
      { word: "संगीत", pronunciation: "san-geet", meaning: "Music", example: "संगीत मन को शांत करता है", image: "🎵" },
      { word: "खुशी", pronunciation: "khu-shee", meaning: "Happiness", example: "खुशी बांटने से बढ़ती है", image: "😊" },
      { word: "दुख", pronunciation: "dukh", meaning: "Sadness", example: "दुख भी जीवन का हिस्सा है", image: "😢" },
      { word: "आकाश", pronunciation: "aa-kaash", meaning: "Sky", example: "आकाश नीला है", image: "🌌" },
      { word: "पृथ्वी", pronunciation: "prith-vee", meaning: "Earth", example: "पृथ्वी हमारा घर है", image: "🌍" },
      { word: "हवा", pronunciation: "ha-vaa", meaning: "Air", example: "स्वच्छ हवा जरूरी है", image: "💨" },
      { word: "आग", pronunciation: "aag", meaning: "Fire", example: "आग से सावधान रहें", image: "🔥" },
      { word: "बर्फ", pronunciation: "barf", meaning: "Ice", example: "बर्फ ठंडी होती है", image: "🧊" },
      { word: "तारा", pronunciation: "taa-raa", meaning: "Star", example: "रात में तारे चमकते हैं", image: "⭐" },
      { word: "सपना", pronunciation: "sap-naa", meaning: "Dream", example: "सपने देखना अच्छा है", image: "💭" },
      { word: "यात्रा", pronunciation: "yaa-traa", meaning: "Journey", example: "यात्रा आनंददायक थी", image: "🧳" }
    ],
    gujarati: [
      { word: "નમસ્તે", pronunciation: "na-mas-te", meaning: "Hello", example: "નમસ્તે, તમે કેમ છો?", image: "🙏" },
      { word: "આભાર", pronunciation: "aa-bhaar", meaning: "Thank you", example: "તમારો આભાર", image: "🙏" },
      { word: "પાણી", pronunciation: "paa-nee", meaning: "Water", example: "મને પાણી જોઈએ", image: "💧" },
      { word: "ખાવાનું", pronunciation: "khaa-va-nu", meaning: "Food", example: "ખાવાનું ખૂબ સ્વાદિષ્ટ છે", image: "🍽️" },
      { word: "ઘર", pronunciation: "ghar", meaning: "Home", example: "હું ઘરે જઈ રહ્યો છું", image: "🏠" },
      { word: "પુસ્તક", pronunciation: "pus-tak", meaning: "Book", example: "આ પુસ્તક સારું છે", image: "📚" },
      { word: "મિત્ર", pronunciation: "mi-tra", meaning: "Friend", example: "તે મારો મિત્ર છે", image: "👫" },
      { word: "સમય", pronunciation: "sa-may", meaning: "Time", example: "સમય ખૂબ કિંમતી છે", image: "⏰" },
      { word: "પ્રેમ", pronunciation: "prem", meaning: "Love", example: "માતાનો પ્રેમ અમૂલ્ય છે", image: "❤️" },
      { word: "સૂર્ય", pronunciation: "soor-ya", meaning: "Sun", example: "સૂર્ય પૂર્વમાં ઉગે છે", image: "☀️" },
      { word: "ચંદ્ર", pronunciation: "chan-dra", meaning: "Moon", example: "ચંદ્ર રાત્રે ચમકે છે", image: "🌙" },
      { word: "ફૂલ", pronunciation: "phool", meaning: "Flower", example: "આ ફૂલ સુંદર છે", image: "🌸" },
      { word: "ઝાડ", pronunciation: "zaad", meaning: "Tree", example: "ઝાડ હવા આપે છે", image: "🌳" },
      { word: "બાળક", pronunciation: "baa-lak", meaning: "Child", example: "બાળક રમી રહ્યું છે", image: "👶" },
      { word: "માતા", pronunciation: "maa-taa", meaning: "Mother", example: "માતાનો પ્રેમ અમૂલ્ય છે", image: "👩" },
      { word: "પિતા", pronunciation: "pi-taa", meaning: "Father", example: "પિતા કામે ગયા છે", image: "👨" },
      { word: "શાળા", pronunciation: "shaa-laa", meaning: "School", example: "બાળકો શાળાએ જાય છે", image: "🏫" },
      { word: "ગાડી", pronunciation: "gaa-dee", meaning: "Car", example: "ગાડી ઝડપથી જઈ રહી છે", image: "🚗" },
      { word: "રંગ", pronunciation: "rang", meaning: "Color", example: "આ રંગ સુંદર છે", image: "🎨" },
      { word: "સંગીત", pronunciation: "san-geet", meaning: "Music", example: "સંગીત મનને શાંત કરે છે", image: "🎵" },
      { word: "ખુશી", pronunciation: "khu-shee", meaning: "Happiness", example: "ખુશી વહેંચવાથી વધે છે", image: "😊" },
      { word: "દુઃખ", pronunciation: "duh-kh", meaning: "Sadness", example: "દુઃખ પણ જીવનનો ભાગ છે", image: "😢" },
      { word: "આકાશ", pronunciation: "aa-kaash", meaning: "Sky", example: "આકાશ વાદળી છે", image: "🌌" },
      { word: "પૃથ્વી", pronunciation: "prith-vee", meaning: "Earth", example: "પૃથ્વી આપણું ઘર છે", image: "🌍" },
      { word: "હવા", pronunciation: "ha-vaa", meaning: "Air", example: "સ્વચ્છ હવા જરૂરી છે", image: "💨" },
      { word: "આગ", pronunciation: "aag", meaning: "Fire", example: "આગથી સાવચેત રહો", image: "🔥" },
      { word: "બરફ", pronunciation: "ba-raf", meaning: "Ice", example: "બરફ ઠંડું હોય છે", image: "🧊" },
      { word: "તારો", pronunciation: "taa-ro", meaning: "Star", example: "રાત્રે તારા ચમકે છે", image: "⭐" },
      { word: "સ્વપ્ન", pronunciation: "svap-na", meaning: "Dream", example: "સ્વપ્ન જોવું સારું છે", image: "💭" },
      { word: "યાત્રા", pronunciation: "yaa-traa", meaning: "Journey", example: "યાત્રા આનંદદાયક હતી", image: "🧳" }
    ],
    punjabi: [
      { word: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", pronunciation: "sat-sree-a-kaal", meaning: "Hello", example: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ, ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?", image: "🙏" },
      { word: "ਧਨਵਾਦ", pronunciation: "dhan-vaad", meaning: "Thank you", example: "ਤੁਹਾਡਾ ਧਨਵਾਦ", image: "🙏" },
      { word: "ਪਾਣੀ", pronunciation: "paa-nee", meaning: "Water", example: "ਮੈਨੂੰ ਪਾਣੀ ਚਾਹੀਦਾ", image: "💧" },
      { word: "ਖਾਣਾ", pronunciation: "khaa-naa", meaning: "Food", example: "ਖਾਣਾ ਬਹੁਤ ਸੁਆਦਲਾ ਹੈ", image: "🍽️" },
      { word: "ਘਰ", pronunciation: "ghar", meaning: "Home", example: "ਮੈਂ ਘਰ ਜਾ ਰਿਹਾ ਹਾਂ", image: "🏠" },
      { word: "ਕਿਤਾਬ", pronunciation: "ki-taab", meaning: "Book", example: "ਇਹ ਕਿਤਾਬ ਚੰਗੀ ਹੈ", image: "📚" },
      { word: "ਦੋਸਤ", pronunciation: "dost", meaning: "Friend", example: "ਉਹ ਮੇਰਾ ਦੋਸਤ ਹੈ", image: "👫" },
      { word: "ਸਮਾਂ", pronunciation: "sa-maan", meaning: "Time", example: "ਸਮਾਂ ਬਹੁਤ ਕੀਮਤੀ ਹੈ", image: "⏰" },
      { word: "ਪਿਆਰ", pronunciation: "pi-aar", meaning: "Love", example: "ਮਾਂ ਦਾ ਪਿਆਰ ਅਨਮੋਲ ਹੈ", image: "❤️" },
      { word: "ਸੂਰਜ", pronunciation: "soo-raj", meaning: "Sun", example: "ਸੂਰਜ ਪੂਰਬ ਵਿੱਚ ਉੱਗਦਾ ਹੈ", image: "☀️" },
      { word: "ਚੰਦ", pronunciation: "chand", meaning: "Moon", example: "ਚੰਦ ਰਾਤ ਨੂੰ ਚਮਕਦਾ ਹੈ", image: "🌙" },
      { word: "ਫੁੱਲ", pronunciation: "phull", meaning: "Flower", example: "ਇਹ ਫੁੱਲ ਸੁੰਦਰ ਹੈ", image: "🌸" },
      { word: "ਰੁੱਖ", pronunciation: "rukh", meaning: "Tree", example: "ਰੁੱਖ ਹਵਾ ਦਿੰਦੇ ਹਨ", image: "🌳" },
      { word: "ਬੱਚਾ", pronunciation: "bach-cha", meaning: "Child", example: "ਬੱਚਾ ਖੇਡ ਰਿਹਾ ਹੈ", image: "👶" },
      { word: "ਮਾਂ", pronunciation: "maan", meaning: "Mother", example: "ਮਾਂ ਦਾ ਪਿਆਰ ਅਨਮੋਲ ਹੈ", image: "👩" },
      { word: "ਪਿਤਾ", pronunciation: "pi-taa", meaning: "Father", example: "ਪਿਤਾ ਕੰਮ ਤੇ ਗਏ ਹਨ", image: "👨" },
      { word: "ਸਕੂਲ", pronunciation: "school", meaning: "School", example: "ਬੱਚੇ ਸਕੂਲ ਜਾਂਦੇ ਹਨ", image: "🏫" },
      { word: "ਗੱਡੀ", pronunciation: "gad-dee", meaning: "Car", example: "ਗੱਡੀ ਤੇਜ਼ ਚੱਲ ਰਹੀ ਹੈ", image: "🚗" },
      { word: "ਰੰਗ", pronunciation: "rang", meaning: "Color", example: "ਇਹ ਰੰਗ ਸੁੰਦਰ ਹੈ", image: "🎨" },
      { word: "ਸੰਗੀਤ", pronunciation: "san-geet", meaning: "Music", example: "ਸੰਗੀਤ ਮਨ ਨੂੰ ਸ਼ਾਂਤ ਕਰਦਾ ਹੈ", image: "🎵" },
      { word: "ਖੁਸ਼ੀ", pronunciation: "khu-shee", meaning: "Happiness", example: "ਖੁਸ਼ੀ ਵੰਡਣ ਨਾਲ ਵਧਦੀ ਹੈ", image: "😊" },
      { word: "ਦੁੱਖ", pronunciation: "dukh", meaning: "Sadness", example: "ਦੁੱਖ ਵੀ ਜ਼ਿੰਦਗੀ ਦਾ ਹਿੱਸਾ ਹੈ", image: "😢" },
      { word: "ਅਸਮਾਨ", pronunciation: "as-maan", meaning: "Sky", example: "ਅਸਮਾਨ ਨੀਲਾ ਹੈ", image: "🌌" },
      { word: "ਧਰਤੀ", pronunciation: "dhar-tee", meaning: "Earth", example: "ਧਰਤੀ ਸਾਡਾ ਘਰ ਹੈ", image: "🌍" },
      { word: "ਹਵਾ", pronunciation: "ha-vaa", meaning: "Air", example: "ਸਾਫ਼ ਹਵਾ ਜ਼ਰੂਰੀ ਹੈ", image: "💨" },
      { word: "ਅੱਗ", pronunciation: "agg", meaning: "Fire", example: "ਅੱਗ ਤੋਂ ਸਾਵਧਾਨ ਰਹੋ", image: "🔥" },
      { word: "ਬਰਫ਼", pronunciation: "ba-raf", meaning: "Ice", example: "ਬਰਫ਼ ਠੰਡੀ ਹੁੰਦੀ ਹੈ", image: "🧊" },
      { word: "ਤਾਰਾ", pronunciation: "taa-raa", meaning: "Star", example: "ਰਾਤ ਨੂੰ ਤਾਰੇ ਚਮਕਦੇ ਹਨ", image: "⭐" },
      { word: "ਸੁਪਨਾ", pronunciation: "su-pa-naa", meaning: "Dream", example: "ਸੁਪਨੇ ਦੇਖਣਾ ਚੰਗਾ ਹੈ", image: "💭" },
      { word: "ਯਾਤਰਾ", pronunciation: "yaa-traa", meaning: "Journey", example: "ਯਾਤਰਾ ਅਨੰਦਦਾਇਕ ਸੀ", image: "🧳" }
    ],
    odia: [
      { word: "ନମସ୍କାର", pronunciation: "na-mas-kaar", meaning: "Hello", example: "ନମସ୍କାର, ଆପଣ କେମିତି ଅଛନ୍ତି?", image: "🙏" },
      { word: "ଧନ୍ୟବାଦ", pronunciation: "dhan-ya-baad", meaning: "Thank you", example: "ଆପଣଙ୍କୁ ଧନ୍ୟବାଦ", image: "🙏" },
      { word: "ପାଣି", pronunciation: "paa-ni", meaning: "Water", example: "ମୋର ପାଣି ଦରକାର", image: "💧" },
      { word: "ଖାଦ୍ୟ", pronunciation: "khaa-dya", meaning: "Food", example: "ଖାଦ୍ୟ ବହୁତ ସ୍ୱାଦିଷ୍ଟ", image: "🍽️" },
      { word: "ଘର", pronunciation: "ghar", meaning: "Home", example: "ମୁଁ ଘରକୁ ଯାଉଛି", image: "🏠" },
      { word: "ବହି", pronunciation: "ba-hi", meaning: "Book", example: "ଏହି ବହି ଭଲ", image: "📚" },
      { word: "ବନ୍ଧୁ", pronunciation: "ban-dhu", meaning: "Friend", example: "ସେ ମୋର ବନ୍ଧୁ", image: "👫" },
      { word: "ସମୟ", pronunciation: "sa-ma-ya", meaning: "Time", example: "ସମୟ ବହୁତ ମୂଲ୍ୟବାନ", image: "⏰" },
      { word: "ପ୍ରେମ", pronunciation: "prem", meaning: "Love", example: "ମାଆର ପ୍ରେମ ଅମୂଲ୍ୟ", image: "❤️" },
      { word: "ସୂର୍ଯ୍ୟ", pronunciation: "soor-ya", meaning: "Sun", example: "ସୂର୍ଯ୍ୟ ପୂର୍ବରେ ଉଦୟ ହୁଏ", image: "☀️" },
      { word: "ଚନ୍ଦ୍ର", pronunciation: "chan-dra", meaning: "Moon", example: "ଚନ୍ଦ୍ର ରାତିରେ ଚମକେ", image: "🌙" },
      { word: "ଫୁଲ", pronunciation: "phul", meaning: "Flower", example: "ଏହି ଫୁଲ ସୁନ୍ଦର", image: "🌸" },
      { word: "ଗଛ", pronunciation: "ga-chha", meaning: "Tree", example: "ଗଛ ହବା ଦିଏ", image: "🌳" },
      { word: "ପିଲା", pronunciation: "pi-laa", meaning: "Child", example: "ପିଲା ଖେଳୁଛି", image: "👶" },
      { word: "ମା", pronunciation: "maa", meaning: "Mother", example: "ମାଆର ପ୍ରେମ ଅମୂଲ୍ୟ", image: "👩" },
      { word: "ବାପା", pronunciation: "baa-paa", meaning: "Father", example: "ବାପା କାମକୁ ଗଲେ", image: "👨" },
      { word: "ସ୍କୁଲ", pronunciation: "school", meaning: "School", example: "ପିଲାମାନେ ସ୍କୁଲ ଯାଆନ୍ତି", image: "🏫" },
      { word: "ଗାଡ଼ି", pronunciation: "gaa-di", meaning: "Car", example: "ଗାଡ଼ି ଦ୍ରୁତ ଯାଉଛି", image: "🚗" },
      { word: "ରଙ୍ଗ", pronunciation: "ra-nga", meaning: "Color", example: "ଏହି ରଙ୍ଗ ସୁନ୍ଦର", image: "🎨" },
      { word: "ସଙ୍ଗୀତ", pronunciation: "san-geet", meaning: "Music", example: "ସଙ୍ଗୀତ ମନ ଶାନ୍ତ କରେ", image: "🎵" },
      { word: "ଖୁସି", pronunciation: "khu-si", meaning: "Happiness", example: "ଖୁସି ବାଣ୍ଟିଲେ ବଢ଼େ", image: "😊" },
      { word: "ଦୁଃଖ", pronunciation: "duh-kha", meaning: "Sadness", example: "ଦୁଃଖ ମଧ୍ୟ ଜୀବନର ଅଂଶ", image: "😢" },
      { word: "ଆକାଶ", pronunciation: "aa-kaash", meaning: "Sky", example: "ଆକାଶ ନୀଳ", image: "🌌" },
      { word: "ପୃଥିବୀ", pronunciation: "pri-thi-bee", meaning: "Earth", example: "ପୃଥିବୀ ଆମର ଘର", image: "🌍" },
      { word: "ବାୟୁ", pronunciation: "baa-yu", meaning: "Air", example: "ଶୁଦ୍ଧ ବାୟୁ ଆବଶ୍ୟକ", image: "💨" },
      { word: "ଅଗ୍ନି", pronunciation: "ag-ni", meaning: "Fire", example: "ଅଗ୍ନିରୁ ସତର୍କ ରୁହନ୍ତୁ", image: "🔥" },
      { word: "ବରଫ", pronunciation: "ba-ra-fa", meaning: "Ice", example: "ବରଫ ଥଣ୍ଡା", image: "🧊" },
      { word: "ତାରା", pronunciation: "taa-raa", meaning: "Star", example: "ରାତିରେ ତାରା ଚମକେ", image: "⭐" },
      { word: "ସ୍ୱପ୍ନ", pronunciation: "svap-na", meaning: "Dream", example: "ସ୍ୱପ୍ନ ଦେଖିବା ଭଲ", image: "💭" },
      { word: "ଯାତ୍ରା", pronunciation: "yaa-traa", meaning: "Journey", example: "ଯାତ୍ରା ଆନନ୍ଦଦାୟକ ଥିଲା", image: "🧳" }
    ],
    kannada: [
      { word: "ನಮಸ್ಕಾರ", pronunciation: "na-mas-kaa-ra", meaning: "Hello", example: "ನಮಸ್ಕಾರ, ಹೇಗಿದ್ದೀರಿ?", image: "🙏" },
      { word: "ಧನ್ಯವಾದ", pronunciation: "dhan-ya-vaa-da", meaning: "Thank you", example: "ನಿಮಗೆ ಧನ್ಯವಾದ", image: "🙏" },
      { word: "ನೀರು", pronunciation: "nee-ru", meaning: "Water", example: "ನನಗೆ ನೀರು ಬೇಕು", image: "💧" },
      { word: "ಊಟ", pronunciation: "oo-ta", meaning: "Food", example: "ಊಟ ತುಂಬಾ ರುಚಿ", image: "🍽️" },
      { word: "ಮನೆ", pronunciation: "ma-ne", meaning: "Home", example: "ನಾನು ಮನೆಗೆ ಹೋಗುತ್ತೇನೆ", image: "🏠" },
      { word: "ಪುಸ್ತಕ", pronunciation: "pus-ta-ka", meaning: "Book", example: "ಈ ಪುಸ್ತಕ ಚೆನ್ನಾಗಿದೆ", image: "📚" },
      { word: "ಗೆಳೆಯ", pronunciation: "ge-le-ya", meaning: "Friend", example: "ಅವನು ನನ್ನ ಗೆಳೆಯ", image: "👫" },
      { word: "ಸಮಯ", pronunciation: "sa-ma-ya", meaning: "Time", example: "ಸಮಯ ಬಹಳ ಮುಖ್ಯ", image: "⏰" },
      { word: "ಪ್ರೀತಿ", pronunciation: "pree-ti", meaning: "Love", example: "ತಾಯಿಯ ಪ್ರೀತಿ ಅಮೂಲ್ಯ", image: "❤️" },
      { word: "ಸೂರ್ಯ", pronunciation: "soor-ya", meaning: "Sun", example: "ಸೂರ್ಯ ಪೂರ್ವದಲ್ಲಿ ಉದಯಿಸುತ್ತಾನೆ", image: "☀️" },
      { word: "ಚಂದ್ರ", pronunciation: "chan-dra", meaning: "Moon", example: "ಚಂದ್ರ ರಾತ್ರಿ ಬೆಳಗುತ್ತಾನೆ", image: "🌙" },
      { word: "ಹೂವು", pronunciation: "hoo-vu", meaning: "Flower", example: "ಈ ಹೂವು ಸುಂದರ", image: "🌸" },
      { word: "ಮರ", pronunciation: "ma-ra", meaning: "Tree", example: "ಮರಗಳು ಗಾಳಿ ಕೊಡುತ್ತವೆ", image: "🌳" },
      { word: "ಮಗು", pronunciation: "ma-gu", meaning: "Child", example: "ಮಗು ಆಟವಾಡುತ್ತಿದೆ", image: "👶" },
      { word: "ಅಮ್ಮ", pronunciation: "am-ma", meaning: "Mother", example: "ಅಮ್ಮನ ಪ್ರೀತಿ ಅಮೂಲ್ಯ", image: "👩" },
      { word: "ಅಪ್ಪ", pronunciation: "ap-pa", meaning: "Father", example: "ಅಪ್ಪ ಕೆಲಸಕ್ಕೆ ಹೋಗಿದ್ದಾರೆ", image: "👨" },
      { word: "ಶಾಲೆ", pronunciation: "shaa-le", meaning: "School", example: "ಮಕ್ಕಳು ಶಾಲೆಗೆ ಹೋಗುತ್ತಾರೆ", image: "🏫" },
      { word: "ಗಾಡಿ", pronunciation: "gaa-di", meaning: "Car", example: "ಗಾಡಿ ವೇಗವಾಗಿ ಹೋಗುತ್ತಿದೆ", image: "🚗" },
      { word: "ಬಣ್ಣ", pronunciation: "ban-na", meaning: "Color", example: "ಈ ಬಣ್ಣ ಸುಂದರ", image: "🎨" },
      { word: "ಸಂಗೀತ", pronunciation: "san-gee-ta", meaning: "Music", example: "ಸಂಗೀತ ಮನಸ್ಸನ್ನು ಶಾಂತಗೊಳಿಸುತ್ತದೆ", image: "🎵" },
      { word: "ಸಂತೋಷ", pronunciation: "san-to-sha", meaning: "Happiness", example: "ಸಂತೋಷ ಹಂಚಿಕೊಂಡರೆ ಹೆಚ್ಚುತ್ತದೆ", image: "😊" },
      { word: "ದುಃಖ", pronunciation: "duh-kha", meaning: "Sadness", example: "ದುಃಖವೂ ಜೀವನದ ಭಾಗ", image: "😢" },
      { word: "ಆಕಾಶ", pronunciation: "aa-kaa-sha", meaning: "Sky", example: "ಆಕಾಶ ನೀಲಿ ಬಣ್ಣದ್ದು", image: "🌌" },
      { word: "ಭೂಮಿ", pronunciation: "bhoo-mi", meaning: "Earth", example: "ಭೂಮಿ ನಮ್ಮ ಮನೆ", image: "🌍" },
      { word: "ಗಾಳಿ", pronunciation: "gaa-li", meaning: "Air", example: "ಶುದ್ಧ ಗಾಳಿ ಅವಶ್ಯಕ", image: "💨" },
      { word: "ಬೆಂಕಿ", pronunciation: "ben-ki", meaning: "Fire", example: "ಬೆಂಕಿಯಿಂದ ಜಾಗರೂಕರಾಗಿರಿ", image: "🔥" },
      { word: "ಮಂಜುಗಡ್ಡೆ", pronunciation: "man-ju-gad-de", meaning: "Ice", example: "ಮಂಜುಗಡ್ಡೆ ತಣ್ಣಗಿರುತ್ತದೆ", image: "🧊" },
      { word: "ನಕ್ಷತ್ರ", pronunciation: "nak-sha-tra", meaning: "Star", example: "ರಾತ್ರಿ ನಕ್ಷತ್ರಗಳು ಹೊಳೆಯುತ್ತವೆ", image: "⭐" },
      { word: "ಕನಸು", pronunciation: "ka-na-su", meaning: "Dream", example: "ಕನಸು ಕಾಣುವುದು ಒಳ್ಳೆಯದು", image: "💭" },
      { word: "ಪ್ರಯಾಣ", pronunciation: "pra-yaa-na", meaning: "Journey", example: "ಪ್ರಯಾಣ ಆನಂದದಾಯಕವಾಗಿತ್ತು", image: "🧳" }
    ],
    // Add other languages similarly...
    tamil: [
      { word: "வணக்கம்", pronunciation: "va-nak-kam", meaning: "Hello", example: "வணக்கம், நீங்கள் எப்படி இருக்கிறீர்கள்?", image: "🙏" },
      { word: "நன்றி", pronunciation: "nan-ri", meaning: "Thank you", example: "உங்களுக்கு நன்றி", image: "🙏" },
      { word: "நீர்", pronunciation: "neer", meaning: "Water", example: "எனக்கு நீர் வேண்டும்", image: "💧" },
      { word: "உணவு", pronunciation: "u-na-vu", meaning: "Food", example: "உணவு மிகவும் சுவையாக இருக்கிறது", image: "🍽️" },
      { word: "வீடு", pronunciation: "vee-du", meaning: "Home", example: "நான் வீட்டிற்கு போகிறேன்", image: "🏠" },
      // ... 25 more words
    ],
    telugu: [
      { word: "నమస్కారం", pronunciation: "na-mas-kaa-ram", meaning: "Hello", example: "నమస్కారం, మీరు ఎలా ఉన్నారు?", image: "🙏" },
      { word: "ధన్యవాదాలు", pronunciation: "dhan-ya-vaa-daa-lu", meaning: "Thank you", example: "మీకు ధన్యవాదాలు", image: "🙏" },
      { word: "నీళ్లు", pronunciation: "neel-lu", meaning: "Water", example: "నాకు నీళ్లు కావాలి", image: "💧" },
      { word: "భోజనం", pronunciation: "bho-ja-nam", meaning: "Food", example: "భోజనం చాలా రుచిగా ఉంది", image: "🍽️" },
      { word: "ఇల్లు", pronunciation: "il-lu", meaning: "Home", example: "నేను ఇంటికి వెళ్తున్నాను", image: "🏠" },
      // ... 25 more words
    ],
    marathi: [
      { word: "नमस्कार", pronunciation: "na-mas-kaar", meaning: "Hello", example: "नमस्कार, तुम्ही कसे आहात?", image: "🙏" },
      { word: "धन्यवाद", pronunciation: "dhan-ya-vaad", meaning: "Thank you", example: "तुमचे धन्यवाद", image: "🙏" },
      { word: "पाणी", pronunciation: "paa-nee", meaning: "Water", example: "मला पाणी हवे", image: "💧" },
      { word: "जेवण", pronunciation: "je-van", meaning: "Food", example: "जेवण खूप चविष्ट आहे", image: "🍽️" },
      { word: "घर", pronunciation: "ghar", meaning: "Home", example: "मी घरी जात आहे", image: "🏠" },
      // ... 25 more words
    ],
    bengali: [
      { word: "নমস্কার", pronunciation: "no-mosh-kar", meaning: "Hello", example: "নমস্কার, আপনি কেমন আছেন?", image: "🙏" },
      { word: "ধন্যবাদ", pronunciation: "dhon-no-baad", meaning: "Thank you", example: "আপনাকে ধন্যবাদ", image: "🙏" },
      { word: "পানি", pronunciation: "pa-ni", meaning: "Water", example: "আমার পানি দরকার", image: "💧" },
      { word: "খাবার", pronunciation: "kha-baar", meaning: "Food", example: "খাবার খুব সুস্বাদু", image: "🍽️" },
      { word: "বাড়ি", pronunciation: "ba-ri", meaning: "Home", example: "আমি বাড়ি যাচ্ছি", image: "🏠" },
      // ... 25 more words
    ],
    malayalam: [
      { word: "നമസ്കാരം", pronunciation: "na-mas-kaa-ram", meaning: "Hello", example: "നമസ്കാരം, നിങ്ങൾ എങ്ങനെയുണ്ട്?", image: "🙏" },
      { word: "നന്ദി", pronunciation: "nan-di", meaning: "Thank you", example: "നിങ്ങൾക്ക് നന്ദി", image: "🙏" },
      { word: "വെള്ളം", pronunciation: "vel-lam", meaning: "Water", example: "എനിക്ക് വെള്ളം വേണം", image: "💧" },
      { word: "ഭക്ഷണം", pronunciation: "bhak-sha-nam", meaning: "Food", example: "ഭക്ഷണം വളരെ രുചികരമാണ്", image: "🍽️" },
      { word: "വീട്", pronunciation: "vee-du", meaning: "Home", example: "ഞാൻ വീട്ടിലേക്ക് പോകുന്നു", image: "🏠" },
      // ... 25 more words
    ]
  };

  const words = wordsData[language] || wordsData.hindi;

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    setShowTranslation(!showTranslation);
  };

  const nextCard = () => {
    setCurrentCard((prev) => (prev + 1) % words.length);
    setShowTranslation(false);
    setIsFlipped(false);
  };

  const prevCard = () => {
    setCurrentCard((prev) => (prev - 1 + words.length) % words.length);
    setShowTranslation(false);
    setIsFlipped(false);
  };

  const playPronunciation = () => {
    // Simulate pronunciation (in real app, you'd use speech synthesis)
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(words[currentCard].word);
      utterance.lang = language === 'hindi' ? 'hi-IN' : 'en-US';
      speechSynthesis.speak(utterance);
    }
  };

  const currentWord = words[currentCard];

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'var(--gradient-accent)',
      padding: '20px'
    }}>
      {/* Navigation */}
      <nav className="card" style={{ marginBottom: '30px' }}>
        <div className="flex-between">
          <Link to="/dashboard" style={{ textDecoration: 'none', color: 'var(--primary-orange)' }}>
            ← Back to Dashboard
          </Link>
          <h2 className="heading-sm" style={{ textTransform: 'capitalize' }}>
            📚 {language} Flash Cards
          </h2>
          <div style={{ color: 'var(--gray-600)' }}>
            {currentCard + 1} / {words.length}
          </div>
        </div>
      </nav>

      <div className="container" style={{ maxWidth: '600px' }}>
        {/* Progress Bar */}
        <div className="progress-bar" style={{ marginBottom: '30px' }}>
          <div className="progress-fill" style={{ width: `${((currentCard + 1) / words.length) * 100}%` }}></div>
        </div>

        {/* Flash Card */}
        <div 
          className="card card-lg"
          style={{
            height: '400px',
            cursor: 'pointer',
            perspective: '1000px',
            marginBottom: '30px'
          }}
          onClick={handleFlip}
        >
          <div style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            textAlign: 'center',
            transition: 'transform 0.6s',
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
          }}>
            {/* Front of card */}
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              backfaceVisibility: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '20px'
            }}>
              <div style={{ fontSize: '4rem' }}>{currentWord.image}</div>
              <h1 className="heading-lg" style={{ color: 'var(--primary-orange)' }}>
                {currentWord.word}
              </h1>
              <p className="text-lg" style={{ color: 'var(--gray-600)' }}>
                [{currentWord.pronunciation}]
              </p>
              <button 
                onClick={(e) => { e.stopPropagation(); playPronunciation(); }}
                className="btn btn-secondary"
              >
                🔊 Pronunciation
              </button>
              <p className="text-sm" style={{ color: 'var(--gray-500)' }}>
                Click to see translation
              </p>
            </div>

            {/* Back of card */}
            <div style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '15px',
              padding: '20px'
            }}>
              <h2 className="heading-md" style={{ color: 'var(--success)' }}>
                {currentWord.meaning}
              </h2>
              <p className="text-lg" style={{ color: 'var(--gray-700)', fontStyle: 'italic' }}>
                "{currentWord.example}"
              </p>
              <p className="text-sm" style={{ color: 'var(--gray-500)' }}>
                Click to flip back
              </p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex-center" style={{ gap: '20px' }}>
          <button onClick={prevCard} className="btn btn-outline">
            ← Previous
          </button>
          <button onClick={nextCard} className="btn btn-primary">
            Next →
          </button>
        </div>

        {/* Quick Actions */}
        <div className="flex-center" style={{ gap: '15px', marginTop: '30px' }}>
          <Link to={`/quiz/${language}`} className="btn btn-secondary">
            📝 Take Quiz
          </Link>
          <Link to={`/games/${language}`} className="btn btn-outline">
            🎮 Play Games
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FlashCards;