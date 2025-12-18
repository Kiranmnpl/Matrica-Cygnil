import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle, Globe, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface UpgradeDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UpgradeDialog({ open, onOpenChange }: UpgradeDialogProps) {
  const { toast } = useToast();
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [language, setLanguage] = useState<string>("en");

  // Messages for different languages
  const messages = {
    en: {
      title: "Upgrade Your Protection",
      subtitle: "Choose a plan to continue protecting your devices:",
      limitReached: "You've reached the free scan limit",
      limitExplanation: "Free accounts are limited to 3 scans. Upgrade to a premium plan for unlimited scans and advanced protection features.",
      successTitle: "Upgrade Successful",
      successMessage: (tier: string, key: string) => `Your account has been upgraded to ${tier}. License key: ${key}`,
      failureTitle: "Upgrade Failed",
      languageSelector: "Select Language",
      individual: "Individual",
      smallCompany: "Small Company",
      enterprise: "Enterprise",
      selectPlan: "Select Plan",
      contactSales: "Contact Sales",
      processing: "Processing...",
      perMonth: "/month",
      device: "device",
      devices: "devices",
      unlimitedDevices: "Unlimited devices",
      unlimitedScans: "Unlimited scans",
      realTimeProtection: "Real-time protection",
      prioritySupport: "Priority support",
      advancedReporting: "Advanced reporting",
      premiumSupport: "24/7 Premium support",
      customDeployment: "Custom deployment"
    },
    hi: {
      title: "अपनी सुरक्षा अपग्रेड करें",
      subtitle: "अपने उपकरणों की सुरक्षा जारी रखने के लिए एक योजना चुनें:",
      limitReached: "आप मुफ्त स्कैन सीमा तक पहुंच गए हैं",
      limitExplanation: "मुफ्त खातों को 3 स्कैन तक सीमित किया गया है। असीमित स्कैन और उन्नत सुरक्षा सुविधाओं के लिए प्रीमियम प्लान में अपग्रेड करें।",
      successTitle: "अपग्रेड सफल",
      successMessage: (tier: string, key: string) => `आपका खाता ${tier} में अपग्रेड कर दिया गया है। लाइसेंस कुंजी: ${key}`,
      failureTitle: "अपग्रेड विफल",
      languageSelector: "भाषा चुनें",
      individual: "व्यक्तिगत",
      smallCompany: "छोटी कंपनी",
      enterprise: "एंटरप्राइज़",
      selectPlan: "प्लान चुनें",
      contactSales: "बिक्री से संपर्क करें",
      processing: "प्रोसेसिंग...",
      perMonth: "/महीना",
      device: "उपकरण",
      devices: "उपकरण",
      unlimitedDevices: "असीमित उपकरण",
      unlimitedScans: "असीमित स्कैन",
      realTimeProtection: "रीयल-टाइम सुरक्षा",
      prioritySupport: "प्राथमिकता समर्थन",
      advancedReporting: "उन्नत रिपोर्टिंग",
      premiumSupport: "24/7 प्रीमियम समर्थन",
      customDeployment: "कस्टम डिप्लॉयमेंट"
    },
    zh: {
      title: "升级您的保护",
      subtitle: "选择一个计划继续保护您的设备：",
      limitReached: "您已达到免费扫描限制",
      limitExplanation: "免费账户限制为3次扫描。升级到高级计划以获得无限扫描和高级保护功能。",
      successTitle: "升级成功",
      successMessage: (tier: string, key: string) => `您的账户已升级至${tier}。许可证密钥：${key}`,
      failureTitle: "升级失败",
      languageSelector: "选择语言",
      individual: "个人",
      smallCompany: "小型公司",
      enterprise: "企业",
      selectPlan: "选择计划",
      contactSales: "联系销售",
      processing: "处理中...",
      perMonth: "/月",
      device: "设备",
      devices: "设备",
      unlimitedDevices: "无限设备",
      unlimitedScans: "无限扫描",
      realTimeProtection: "实时保护",
      prioritySupport: "优先支持",
      advancedReporting: "高级报告",
      premiumSupport: "24/7高级支持",
      customDeployment: "自定义部署"
    },
    es: {
      title: "Mejore su Protección",
      subtitle: "Elija un plan para seguir protegiendo sus dispositivos:",
      limitReached: "Ha alcanzado el límite de escaneos gratuitos",
      limitExplanation: "Las cuentas gratuitas están limitadas a 3 escaneos. Actualice a un plan premium para obtener escaneos ilimitados y funciones de protección avanzada.",
      successTitle: "Actualización Exitosa",
      successMessage: (tier: string, key: string) => `Su cuenta ha sido actualizada a ${tier}. Clave de licencia: ${key}`,
      failureTitle: "Actualización Fallida",
      languageSelector: "Seleccionar Idioma",
      individual: "Individual",
      smallCompany: "Pequeña Empresa",
      enterprise: "Empresa",
      selectPlan: "Seleccionar Plan",
      contactSales: "Contactar Ventas",
      processing: "Procesando...",
      perMonth: "/mes",
      device: "dispositivo",
      devices: "dispositivos",
      unlimitedDevices: "Dispositivos ilimitados",
      unlimitedScans: "Escaneos ilimitados",
      realTimeProtection: "Protección en tiempo real",
      prioritySupport: "Soporte prioritario",
      advancedReporting: "Informes avanzados",
      premiumSupport: "Soporte premium 24/7",
      customDeployment: "Implementación personalizada"
    },
    fr: {
      title: "Améliorez Votre Protection",
      subtitle: "Choisissez un plan pour continuer à protéger vos appareils :",
      limitReached: "Vous avez atteint la limite d'analyses gratuites",
      limitExplanation: "Les comptes gratuits sont limités à 3 analyses. Passez à un plan premium pour bénéficier d'analyses illimitées et de fonctions de protection avancées.",
      successTitle: "Mise à niveau réussie",
      successMessage: (tier: string, key: string) => `Votre compte a été mis à niveau vers ${tier}. Clé de licence : ${key}`,
      failureTitle: "Échec de la mise à niveau",
      languageSelector: "Sélectionner la langue",
      individual: "Individuel",
      smallCompany: "Petite Entreprise",
      enterprise: "Entreprise",
      selectPlan: "Sélectionner le Plan",
      contactSales: "Contacter les Ventes",
      processing: "Traitement en cours...",
      perMonth: "/mois",
      device: "appareil",
      devices: "appareils",
      unlimitedDevices: "Appareils illimités",
      unlimitedScans: "Analyses illimitées",
      realTimeProtection: "Protection en temps réel",
      prioritySupport: "Support prioritaire",
      advancedReporting: "Rapports avancés",
      premiumSupport: "Support premium 24/7",
      customDeployment: "Déploiement personnalisé"
    },
    ja: {
      title: "保護をアップグレード",
      subtitle: "デバイスの保護を継続するプランを選択してください：",
      limitReached: "無料スキャンの上限に達しました",
      limitExplanation: "無料アカウントは3回のスキャンに制限されています。無制限のスキャンと高度な保護機能を利用するには、プレミアムプランにアップグレードしてください。",
      successTitle: "アップグレード成功",
      successMessage: (tier: string, key: string) => `アカウントが${tier}にアップグレードされました。ライセンスキー：${key}`,
      failureTitle: "アップグレード失敗",
      languageSelector: "言語を選択",
      individual: "個人",
      smallCompany: "小規模企業",
      enterprise: "企業",
      selectPlan: "プランを選択",
      contactSales: "営業に連絡",
      processing: "処理中...",
      perMonth: "/月",
      device: "デバイス",
      devices: "デバイス",
      unlimitedDevices: "無制限のデバイス",
      unlimitedScans: "無制限のスキャン",
      realTimeProtection: "リアルタイム保護",
      prioritySupport: "優先サポート",
      advancedReporting: "高度なレポート",
      premiumSupport: "24/7プレミアムサポート",
      customDeployment: "カスタム導入"
    },
    ta: {
      title: "உங்கள் பாதுகாப்பை மேம்படுத்தவும்",
      subtitle: "உங்கள் சாதனங்களைத் தொடர்ந்து பாதுகாக்க ஒரு திட்டத்தைத் தேர்வுசெய்யவும்:",
      limitReached: "நீங்கள் இலவச ஸ்கேன் வரம்பை அடைந்துவிட்டீர்கள்",
      limitExplanation: "இலவச கணக்குகள் 3 ஸ்கேன்களுக்கு மட்டுப்படுத்தப்பட்டுள்ளன. வரம்பற்ற ஸ்கேன்கள் மற்றும் மேம்பட்ட பாதுகாப்பு அம்சங்களுக்கு பிரீமியம் திட்டத்திற்கு மேம்படுத்தவும்.",
      successTitle: "மேம்படுத்தல் வெற்றி",
      successMessage: (tier: string, key: string) => `உங்கள் கணக்கு ${tier}க்கு மேம்படுத்தப்பட்டுள்ளது. உரிம விசை: ${key}`,
      failureTitle: "மேம்படுத்தல் தோல்வியடைந்தது",
      languageSelector: "மொழியைத் தேர்ந்தெடுக்கவும்",
      individual: "தனிநபர்",
      smallCompany: "சிறு நிறுவனம்",
      enterprise: "பெரு நிறுவனம்",
      selectPlan: "திட்டத்தைத் தேர்ந்தெடுக்கவும்",
      contactSales: "விற்பனையைத் தொடர்பு கொள்ளுங்கள்",
      processing: "செயலாக்கமாக உள்ளது...",
      perMonth: "/மாதம்",
      device: "சாதனம்",
      devices: "சாதனங்கள்",
      unlimitedDevices: "வரம்பற்ற சாதனங்கள்",
      unlimitedScans: "வரம்பற்ற ஸ்கேன்கள்",
      realTimeProtection: "ரியல்-டைம் பாதுகாப்பு",
      prioritySupport: "முன்னுரிமை ஆதரவு",
      advancedReporting: "மேம்பட்ட அறிக்கை",
      premiumSupport: "24/7 பிரீமியம் ஆதரவு",
      customDeployment: "தனிப்பயன் பயன்பாடு"
    },
    bn: {
      title: "আপনার সুরক্ষা আপগ্রেড করুন",
      subtitle: "আপনার ডিভাইসগুলি সুরক্ষিত রাখতে একটি পরিকল্পনা বেছে নিন:",
      limitReached: "আপনি বিনামূল্যের স্ক্যান সীমায় পৌঁছে গেছেন",
      limitExplanation: "বিনামূল্যের অ্যাকাউন্টগুলি 3টি স্ক্যানের মধ্যে সীমাবদ্ধ। আনলিমিটেড স্ক্যান এবং উন্নত সুরক্ষা বৈশিষ্ট্যগুলির জন্য প্রিমিয়াম প্ল্যানে আপগ্রেড করুন।",
      successTitle: "আপগ্রেড সফল",
      successMessage: (tier: string, key: string) => `আপনার অ্যাকাউন্ট ${tier}-এ আপগ্রেড করা হয়েছে। লাইসেন্স কী: ${key}`,
      failureTitle: "আপগ্রেড ব্যর্থ হয়েছে",
      languageSelector: "ভাষা নির্বাচন করুন",
      individual: "ব্যক্তিগত",
      smallCompany: "ছোট কোম্পানি",
      enterprise: "এন্টারপ্রাইজ",
      selectPlan: "প্ল্যান নির্বাচন করুন",
      contactSales: "বিক্রয় বিভাগে যোগাযোগ করুন",
      processing: "প্রক্রিয়াকরণ হচ্ছে...",
      perMonth: "/মাস",
      device: "ডিভাইস",
      devices: "ডিভাইসগুলি",
      unlimitedDevices: "আনলিমিটেড ডিভাইস",
      unlimitedScans: "আনলিমিটেড স্ক্যান",
      realTimeProtection: "রিয়েল-টাইম সুরক্ষা",
      prioritySupport: "অগ্রাধিকার সমর্থন",
      advancedReporting: "উন্নত রিপোর্টিং",
      premiumSupport: "24/7 প্রিমিয়াম সমর্থন",
      customDeployment: "কাস্টম ডেপ্লয়মেন্ট"
    }
  };

  // Get the current language's messages, default to English
  const t = messages[language as keyof typeof messages] || messages.en;

  const upgradeMutation = useMutation({
    mutationFn: async (tier: string) => {
      const res = await apiRequest("POST", "/api/license/generate", { tier });
      return res.json();
    },
    onSuccess: (data) => {
      toast({
        title: t.successTitle,
        description: t.successMessage(data.tier, data.licenseKey),
      });
      // Refresh user data
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      onOpenChange(false);
    },
    onError: (error) => {
      toast({
        title: t.failureTitle,
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleUpgrade = (tier: string) => {
    setSelectedTier(tier);
    upgradeMutation.mutate(tier);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center justify-between mb-4">
            <DialogTitle className="text-xl">{t.title}</DialogTitle>
            <div className="flex items-center space-x-2">
              <Globe className="h-4 w-4 text-muted-foreground" />
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="h-8 w-[120px]">
                  <SelectValue placeholder={t.languageSelector} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
                  <SelectItem value="bn">বাংলা (Bengali)</SelectItem>
                  <SelectItem value="ta">தமிழ் (Tamil)</SelectItem>
                  <SelectItem value="zh">中文 (Chinese)</SelectItem>
                  <SelectItem value="es">Español (Spanish)</SelectItem>
                  <SelectItem value="fr">Français (French)</SelectItem>
                  <SelectItem value="ja">日本語 (Japanese)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="bg-amber-50 border border-amber-200 rounded-md p-4 mb-4">
            <div className="flex items-start">
              <AlertTriangle className="h-5 w-5 text-amber-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <h3 className="font-medium text-amber-800">{t.limitReached}</h3>
                <p className="text-sm text-amber-700 mt-1">{t.limitExplanation}</p>
              </div>
            </div>
          </div>
          
          <DialogDescription>{t.subtitle}</DialogDescription>
        </DialogHeader>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Individual Plan */}
          <Card className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
            <CardContent className="p-0">
              <div className="p-4 bg-gray-50 border-b">
                <h3 className="text-lg font-medium text-gray-900">{t.individual}</h3>
                <p className="mt-1 text-2xl font-bold text-primary">$5.99<span className="text-sm font-normal text-gray-500">{t.perMonth}</span></p>
              </div>
              <div className="p-4">
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary-600 mr-2" />
                    <span className="text-sm">1 {t.device}</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary-600 mr-2" />
                    <span className="text-sm">{t.unlimitedScans}</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary-600 mr-2" />
                    <span className="text-sm">{t.realTimeProtection}</span>
                  </li>
                </ul>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Button 
                className="w-full" 
                onClick={() => handleUpgrade("individual")}
                disabled={upgradeMutation.isPending && selectedTier === "individual"}
              >
                {upgradeMutation.isPending && selectedTier === "individual" ? t.processing : t.selectPlan}
              </Button>
            </CardFooter>
          </Card>
          
          {/* Small Company Plan */}
          <Card className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow border-primary">
            <CardContent className="p-0">
              <div className="p-4 bg-primary-50 border-b border-primary">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium text-gray-900">{t.smallCompany}</h3>
                  <span className="px-2 py-1 text-xs bg-primary-100 text-primary-800 rounded-full">Popular</span>
                </div>
                <p className="mt-1 text-2xl font-bold text-primary">$19.99<span className="text-sm font-normal text-gray-500">{t.perMonth}</span></p>
              </div>
              <div className="p-4">
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary-600 mr-2" />
                    <span className="text-sm">5 {t.devices}</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary-600 mr-2" />
                    <span className="text-sm">{t.unlimitedScans}</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary-600 mr-2" />
                    <span className="text-sm">{t.prioritySupport}</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary-600 mr-2" />
                    <span className="text-sm">{t.advancedReporting}</span>
                  </li>
                </ul>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Button 
                className="w-full" 
                onClick={() => handleUpgrade("small")}
                disabled={upgradeMutation.isPending && selectedTier === "small"}
              >
                {upgradeMutation.isPending && selectedTier === "small" ? t.processing : t.selectPlan}
              </Button>
            </CardFooter>
          </Card>
          
          {/* Enterprise Plan */}
          <Card className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
            <CardContent className="p-0">
              <div className="p-4 bg-gray-50 border-b">
                <h3 className="text-lg font-medium text-gray-900">{t.enterprise}</h3>
                <p className="mt-1 text-2xl font-bold text-primary">$99.99<span className="text-sm font-normal text-gray-500">{t.perMonth}</span></p>
              </div>
              <div className="p-4">
                <ul className="space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary-600 mr-2" />
                    <span className="text-sm">{t.unlimitedDevices}</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary-600 mr-2" />
                    <span className="text-sm">{t.unlimitedScans}</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary-600 mr-2" />
                    <span className="text-sm">{t.premiumSupport}</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-secondary-600 mr-2" />
                    <span className="text-sm">{t.customDeployment}</span>
                  </li>
                </ul>
              </div>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Button 
                className="w-full" 
                onClick={() => handleUpgrade("enterprise")}
                disabled={upgradeMutation.isPending && selectedTier === "enterprise"}
              >
                {upgradeMutation.isPending && selectedTier === "enterprise" ? t.processing : t.contactSales}
              </Button>
            </CardFooter>
          </Card>
        </div>
        
        <DialogFooter className="mt-4">
          <p className="text-sm text-muted-foreground">
            * All plans include real-time scanning and threat protection across all your messaging apps
          </p>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
