import Image from 'next/image';
import { GetStaticProps, NextPage, GetStaticPropsContext } from 'next';
import { useTranslation } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import i18nextConfig from '../../../next-i18next.config.js';
import { getStaticPaths } from '../../lib/getStatic.js';

const namespacesRequired = ['common', 'navbar', 'footer', 'product1'];

interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
}

interface ProductPageProps {
  features: Feature[];
}

const Product1Page: NextPage<ProductPageProps> = ({ features }) => {
  const { t } = useTranslation('product1');

  return (
    <>
      <div className="bg-gradient-to-br from-blue-50 to-white py-16 md:py-24 px-4">
        <div className="container mx-auto text-center mb-12 md:mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--secondary)] font-[Poppins] mb-4">
            {t('pageTitle', { defaultValue: '智能数据分析平台' })}
          </h1>
          <p className="text-lg md:text-xl text-[var(--accent-gray)] font-[Asap] max-w-3xl mx-auto">
            {t('pageDescription', { defaultValue: '强大的数据分析工具，助力企业做出更明智的决策' })}
          </p>
        </div>
      </div>

      <div className="bg-white py-16 md:py-24 px-4">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative w-full h-80 md:h-[400px] rounded-lg overflow-hidden shadow-lg">
            <Image
              src="/images/about-variant-image.webp"
              alt={t('introSection.imageAlt', { defaultValue: '产品概览图' })}
              layout="fill"
              objectFit="cover"
            />
          </div>
          <div className="max-w-lg">
            <p className="text-lg md:text-xl font-semibold text-[var(--primary)] tracking-[.05em] font-[Poppins] mb-4">
              {t('introSection.subtitle', { defaultValue: '产品介绍' })}
            </p>
            <h2 className="text-3xl md:text-4xl font-medium text-black font-[Poppins] leading-tight mb-6">
              {t('introSection.title', { defaultValue: '数据驱动的智能决策系统' })}
            </h2>
            <p className="text-base md:text-lg text-gray-700 font-[Asap] leading-relaxed mb-4">
              {t('introSection.description1', { defaultValue: '我们的智能数据分析平台采用先进的机器学习算法和大数据技术，能够快速处理和分析海量数据，为企业提供准确的洞察和预测。' })}
            </p>
            <p className="text-base md:text-lg text-gray-700 font-[Asap] leading-relaxed">
              {t('introSection.description2', { defaultValue: '无论是销售预测、客户行为分析还是运营优化，我们的平台都能提供专业的解决方案。' })}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-16 md:py-24 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12 md:mb-16">
            <p className="text-lg md:text-xl font-semibold text-[var(--primary)] tracking-[.05em] font-[Poppins] mb-4">
              {t('featuresSection.subtitle', { defaultValue: '核心功能' })}
            </p>
            <h2 className="text-3xl md:text-4xl font-medium text-black font-[Poppins] leading-tight mb-4">
              {t('featuresSection.title', { defaultValue: '强大的功能特性' })}
            </h2>
            <p className="text-base md:text-lg text-[var(--accent-gray)] font-[Asap] max-w-2xl mx-auto">
              {t('featuresSection.description', { defaultValue: '全方位的功能模块，满足企业各类数据分析需求' })}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-[var(--primary)] rounded-lg flex items-center justify-center mb-4">
                  <span className="text-2xl text-white">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-semibold text-black font-[Poppins] mb-3">{feature.title}</h3>
                <p className="text-sm text-gray-600 font-[Asap] leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white py-16 md:py-24 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-lg md:text-xl font-semibold text-[var(--primary)] tracking-[.05em] font-[Poppins] mb-4">
              {t('benefitsSection.subtitle', { defaultValue: '产品优势' })}
            </p>
            <h2 className="text-3xl md:text-4xl font-medium text-black font-[Poppins] leading-tight mb-8">
              {t('benefitsSection.title', { defaultValue: '为什么选择我们' })}
            </h2>
          </div>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-black font-[Poppins] mb-2">
                  {t('benefitsSection.benefit1.title', { defaultValue: '易于使用' })}
                </h3>
                <p className="text-gray-600 font-[Asap]">
                  {t('benefitsSection.benefit1.description', { defaultValue: '直观的界面设计，无需专业技能即可快速上手' })}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-black font-[Poppins] mb-2">
                  {t('benefitsSection.benefit2.title', { defaultValue: '高性能处理' })}
                </h3>
                <p className="text-gray-600 font-[Asap]">
                  {t('benefitsSection.benefit2.description', { defaultValue: '分布式架构支持海量数据实时处理和分析' })}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-white font-bold">✓</span>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-black font-[Poppins] mb-2">
                  {t('benefitsSection.benefit3.title', { defaultValue: '安全可靠' })}
                </h3>
                <p className="text-gray-600 font-[Asap]">
                  {t('benefitsSection.benefit3.description', { defaultValue: '企业级安全保障，数据加密传输和存储' })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const getStaticProps: GetStaticProps<ProductPageProps, { locale: string }> = async (context: GetStaticPropsContext<{ locale: string }>) => {
  const locale = context.params?.locale || i18nextConfig.i18n.defaultLocale;
  let features: Feature[] = [];
  let allTranslations = {};

  try {
    const fs = await import('fs');
    const path = await import('path');
    const filePath = path.join(process.cwd(), 'public', 'locales', locale, 'product1Data.json');
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const jsonData = JSON.parse(fileContent);
    features = jsonData.features || [];
    allTranslations = await serverSideTranslations(locale, namespacesRequired);
  } catch (error) {
    console.error(`Error reading product1Data.json for locale ${locale}:`, error);
    allTranslations = await serverSideTranslations(locale, namespacesRequired).catch(() => ({}));
  }

  return {
    props: {
      ...allTranslations,
      features,
    },
  };
};

export { getStaticPaths, getStaticProps };
export default Product1Page;
