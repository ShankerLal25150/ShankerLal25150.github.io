import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

df3 = pd.read_csv('/content/diabetes_binary_5050split_health_indicators_BRFSS2015.csv')

print("Shape:", df3.shape)
print("\nData types:")
print(df3.dtypes)
print("\nMissing values:")
print(df3.isnull().sum())
print("\nTarget distribution:")
print(df3['Diabetes_binary'].value_counts())
print(df3['Diabetes_binary'].value_counts(normalize=True).round(3))

df3['Diabetes_binary'] = df3['Diabetes_binary'].astype(int)
print("Target dtype:", df3['Diabetes_binary'].dtype)
print(df3['Diabetes_binary'].value_counts())

"""# **EDA**"""

plt.figure(figsize=(6, 4))
ax = sns.countplot(x='Diabetes_binary', data=df3,
                   hue='Diabetes_binary',
                   palette=['#2196F3', '#F44336'],
                   legend=False)
plt.title('Class Distribution — DS3 BRFSS Balanced', fontweight='bold')
plt.xticks([0, 1], ['No Diabetes', 'Diabetes'])
plt.xlabel('Diabetes Status')
plt.ylabel('Count')

for p in ax.patches:
    ax.annotate(f'{int(p.get_height()):,}\n({p.get_height()/len(df3)*100:.1f}%)',
                (p.get_x() + p.get_width()/2, p.get_height()),
                ha='center', va='bottom', fontweight='bold')
plt.tight_layout()
plt.show()

fig, axes = plt.subplots(1, 2, figsize=(12, 4))

for label, color in zip([0, 1], ['#2196F3', '#F44336']):
    subset = df3[df3['Diabetes_binary'] == label]['BMI']
    axes[0].hist(subset, bins=40, alpha=0.6, color=color,
                 label='No Diabetes' if label == 0 else 'Diabetes',
                 density=True)
axes[0].set_title('BMI Distribution by Diabetes Status — DS3', fontweight='bold')
axes[0].set_xlabel('BMI')
axes[0].set_ylabel('Density')
axes[0].legend()

sns.boxplot(x='Diabetes_binary', y='BMI', data=df3,
            hue='Diabetes_binary',
            palette=['#2196F3', '#F44336'],
            legend=False,
            ax=axes[1])
axes[1].set_title('BMI Boxplot by Diabetes Status — DS3', fontweight='bold')
axes[1].set_xticks([0, 1])
axes[1].set_xticklabels(['No Diabetes', 'Diabetes'])
axes[1].set_xlabel('Diabetes Status')

plt.tight_layout()
plt.show()

print("BMI stats by class:")
print(df3.groupby('Diabetes_binary')['BMI'].describe().round(2))

plt.figure(figsize=(14, 10))
corr3 = df3.corr()

sns.heatmap(corr3,
            annot=True,
            fmt='.2f',
            cmap='coolwarm',
            center=0,
            square=True,
            linewidths=0.5,
            annot_kws={'size': 7})
plt.title('Feature Correlation Heatmap — DS3', fontweight='bold')
plt.tight_layout()
plt.show()

print("\nTop correlations with Diabetes_binary:")
print(corr3['Diabetes_binary']
      .drop('Diabetes_binary')
      .abs()
      .sort_values(ascending=False)
      .round(3))

mean_by_class3 = df3.groupby('Diabetes_binary').mean()
mean_diff3 = mean_by_class3.loc[1] - mean_by_class3.loc[0]
mean_diff3_sorted = mean_diff3.abs().sort_values(ascending=False)

plt.figure(figsize=(12, 7))
colors = ['#F44336' if mean_diff3[f] > 0 else '#2196F3'
          for f in mean_diff3_sorted.index]
plt.barh(mean_diff3_sorted.index,
         mean_diff3[mean_diff3_sorted.index],
         color=colors)
plt.axvline(0, color='black', linewidth=0.8)
plt.title('Mean Feature Difference: Diabetic vs Non-Diabetic — DS3',
          fontweight='bold')
plt.xlabel('Mean Difference (Diabetic minus Non-Diabetic)')
plt.tight_layout()
plt.show()

print("\nMean values by class:")
print(mean_by_class3.T.round(3))

top_features = ['GenHlth', 'HighBP', 'BMI', 'Age', 'HighChol', 'DiffWalk']

fig, axes = plt.subplots(2, 3, figsize=(15, 8))
axes = axes.flatten()

# Sample directly without groupby
df3_sample = df3.groupby('Diabetes_binary').sample(n=5000, random_state=42).reset_index(drop=True)

for i, col in enumerate(top_features):
    sns.histplot(data=df3_sample, x=col, hue='Diabetes_binary',
                 bins=20, ax=axes[i], kde=False,
                 palette=['#2196F3', '#F44336'])
    axes[i].set_title(f'{col} by Diabetes Status — DS3', fontweight='bold')
    axes[i].legend(labels=['No Diabetes', 'Diabetes'])

plt.suptitle('Top Feature Distributions — DS3',
             fontsize=13, fontweight='bold', y=1.02)
plt.tight_layout()
plt.show()

"""# **Pre-Processing**"""

# Convert target to integer
df3['Diabetes_binary'] = df3['Diabetes_binary'].astype(int)

X3 = df3.drop(columns=['Diabetes_binary'])
y3 = df3['Diabetes_binary']

print("X shape:", X3.shape)
print("y shape:", y3.shape)
print("\nTarget distribution:")
print(y3.value_counts())
print(y3.value_counts(normalize=True).round(3))

from sklearn.model_selection import train_test_split

X3_train, X3_test, y3_train, y3_test = train_test_split(
    X3, y3,
    test_size=0.2,
    stratify=y3,
    random_state=42
)

print("Train size:", X3_train.shape)
print("Test size:", X3_test.shape)
print("\nClass distribution in train:")
print(y3_train.value_counts(normalize=True).round(3))
print("\nClass distribution in test:")
print(y3_test.value_counts(normalize=True).round(3))

from sklearn.pipeline import Pipeline
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler

# Identical column definitions to DS2
continuous_cols = ['BMI', 'GenHlth', 'MentHlth', 'PhysHlth', 'Age',
                   'Education', 'Income']

binary_cols = ['HighBP', 'HighChol', 'CholCheck', 'Smoker', 'Stroke',
               'HeartDiseaseorAttack', 'PhysActivity', 'Fruits', 'Veggies',
               'HvyAlcoholConsump', 'AnyHealthcare', 'NoDocbcCost',
               'DiffWalk', 'Sex']

preprocessor3 = ColumnTransformer([
    ('scale', StandardScaler(), continuous_cols),
    ('passthrough', 'passthrough', binary_cols)
])

print("Continuous columns:", len(continuous_cols))
print("Binary columns:", len(binary_cols))
print("Total:", len(continuous_cols) + len(binary_cols), "features")

X3_train_processed = preprocessor3.fit_transform(X3_train)
X3_test_processed  = preprocessor3.transform(X3_test)

print("Processed train shape:", X3_train_processed.shape)
print("Processed test shape:", X3_test_processed.shape)

scaled_portion = X3_train_processed[:, :7]

print("\nMean after scaling (should be ~0):")
means = scaled_portion.mean(axis=0).round(3)
for col, val in zip(continuous_cols, means):
    print(f"  {col}: {val}")

print("\nStd after scaling (should be ~1):")
stds = scaled_portion.std(axis=0).round(3)
for col, val in zip(continuous_cols, stds):
    print(f"  {col}: {val}")

binary_portion = X3_train_processed[:, 7:]

print("Binary columns check:")
print("Unique values:", np.unique(binary_portion[:100]))
print("Should only contain 0.0 and 1.0")
print("\nPreprocessor built successfully for DS3")

"""# **MODEL TRAINING**"""

from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score
import seaborn as sns
import matplotlib.pyplot as plt

lr3_pipe = Pipeline([
    ('preprocessor', preprocessor3),
    ('model', LogisticRegression(max_iter=1000,
                                  random_state=42))
])

lr3_pipe.fit(X3_train, y3_train)

y3_pred_lr  = lr3_pipe.predict(X3_test)
y3_proba_lr = lr3_pipe.predict_proba(X3_test)[:, 1]

print("=== Logistic Regression — DS3 ===")
print(classification_report(y3_test, y3_pred_lr))
print("AUC-ROC:", roc_auc_score(y3_test, y3_proba_lr).round(4))

cm3_lr = confusion_matrix(y3_test, y3_pred_lr)

plt.figure(figsize=(6, 4))
sns.heatmap(cm3_lr, annot=True, fmt='d', cmap='Blues',
            xticklabels=['No Diabetes', 'Diabetes'],
            yticklabels=['No Diabetes', 'Diabetes'])
plt.title('Confusion Matrix — Logistic Regression DS3')
plt.xlabel('Predicted')
plt.ylabel('Actual')
plt.tight_layout()
plt.show()

print("TN:", cm3_lr[0,0], "FP:", cm3_lr[0,1])
print("FN:", cm3_lr[1,0], "TP:", cm3_lr[1,1])

from sklearn.ensemble import RandomForestClassifier

rf3_pipe = Pipeline([
    ('preprocessor', preprocessor3),
    ('model', RandomForestClassifier(n_estimators=100,
                                      random_state=42,
                                      n_jobs=-1))
])

rf3_pipe.fit(X3_train, y3_train)

y3_pred_rf  = rf3_pipe.predict(X3_test)
y3_proba_rf = rf3_pipe.predict_proba(X3_test)[:, 1]

print("=== Random Forest — DS3 ===")
print(classification_report(y3_test, y3_pred_rf))
print("AUC-ROC:", roc_auc_score(y3_test, y3_proba_rf).round(4))

cm3_rf = confusion_matrix(y3_test, y3_pred_rf)

plt.figure(figsize=(6, 4))
sns.heatmap(cm3_rf, annot=True, fmt='d', cmap='Blues',
            xticklabels=['No Diabetes', 'Diabetes'],
            yticklabels=['No Diabetes', 'Diabetes'])
plt.title('Confusion Matrix — Random Forest DS3')
plt.xlabel('Predicted')
plt.ylabel('Actual')
plt.tight_layout()
plt.show()

print("TN:", cm3_rf[0,0], "FP:", cm3_rf[0,1])
print("FN:", cm3_rf[1,0], "TP:", cm3_rf[1,1])

from xgboost import XGBClassifier

# No scale_pos_weight needed — balanced dataset
xgb3_pipe = Pipeline([
    ('preprocessor', preprocessor3),
    ('model', XGBClassifier(eval_metric='logloss',
                             random_state=42,
                             n_jobs=-1))
])

xgb3_pipe.fit(X3_train, y3_train)

y3_pred_xgb  = xgb3_pipe.predict(X3_test)
y3_proba_xgb = xgb3_pipe.predict_proba(X3_test)[:, 1]

print("=== XGBoost — DS3 ===")
print(classification_report(y3_test, y3_pred_xgb))
print("AUC-ROC:", roc_auc_score(y3_test, y3_proba_xgb).round(4))

cm3_xgb = confusion_matrix(y3_test, y3_pred_xgb)

plt.figure(figsize=(6, 4))
sns.heatmap(cm3_xgb, annot=True, fmt='d', cmap='Blues',
            xticklabels=['No Diabetes', 'Diabetes'],
            yticklabels=['No Diabetes', 'Diabetes'])
plt.title('Confusion Matrix — XGBoost DS3')
plt.xlabel('Predicted')
plt.ylabel('Actual')
plt.tight_layout()
plt.show()

print("TN:", cm3_xgb[0,0], "FP:", cm3_xgb[0,1])
print("FN:", cm3_xgb[1,0], "TP:", cm3_xgb[1,1])

from sklearn.metrics import (precision_score, recall_score,
                              f1_score, accuracy_score)
import pandas as pd

# Initialize with DS1 and DS2 results
results = {
    'DS1_LogisticRegression': {
        'accuracy': 0.8879, 'precision': 0.4234,
        'recall': 0.8818, 'f1': 0.5721, 'auc_roc': 0.9620
    },
    'DS1_RandomForest': {
        'accuracy': 0.9684, 'precision': 0.9178,
        'recall': 0.6900, 'f1': 0.7878, 'auc_roc': 0.9626
    },
    'DS1_XGBoost': {
        'accuracy': 0.9194, 'precision': 0.5151,
        'recall': 0.8835, 'f1': 0.6508, 'auc_roc': 0.9761
    },
    'DS2_LogisticRegression': {
        'accuracy': 0.7316, 'precision': 0.3108,
        'recall': 0.7608, 'f1': 0.4413, 'auc_roc': 0.8196
    },
    'DS2_RandomForest': {
        'accuracy': 0.8572, 'precision': 0.4633,
        'recall': 0.1580, 'f1': 0.2357, 'auc_roc': 0.7928
    },
    'DS2_XGBoost': {
        'accuracy': 0.7284, 'precision': 0.3100,
        'recall': 0.7745, 'f1': 0.4428, 'auc_roc': 0.8218
    }
}

# Add DS3 results
for name, y3_pred, y3_proba in [
    ('DS3_LogisticRegression', y3_pred_lr,  y3_proba_lr),
    ('DS3_RandomForest',       y3_pred_rf,  y3_proba_rf),
    ('DS3_XGBoost',            y3_pred_xgb, y3_proba_xgb)
]:
    results[name] = {
        'accuracy':  round(accuracy_score(y3_test,  y3_pred), 4),
        'precision': round(precision_score(y3_test, y3_pred), 4),
        'recall':    round(recall_score(y3_test,    y3_pred), 4),
        'f1':        round(f1_score(y3_test,        y3_pred), 4),
        'auc_roc':   round(roc_auc_score(y3_test,   y3_proba), 4)
    }

results_df = pd.DataFrame(results).T
print(results_df)

"""# **FEATURE IMPORTANCE**"""

import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Get feature names
feature_names3 = preprocessor3.get_feature_names_out()
feature_names3_clean = (pd.Series(feature_names3)
                        .str.replace('scale__', '', regex=False)
                        .str.replace('passthrough__', '', regex=False)
                        .tolist())

# Random Forest importances
rf3_model = rf3_pipe.named_steps['model']
importances3 = pd.Series(
    rf3_model.feature_importances_,
    index=feature_names3_clean
).sort_values(ascending=False)

print("Top 10 Feature Importances — Random Forest DS3:")
print(importances3.head(10).round(4))

plt.figure(figsize=(10, 6))
sns.barplot(x=importances3.head(10).values,
            y=importances3.head(10).index,
            hue=importances3.head(10).index,
            palette='viridis',
            legend=False)
plt.title('Top 10 Feature Importances — Random Forest DS3', fontweight='bold')
plt.xlabel('Importance Score')
plt.tight_layout()
plt.show()

xgb3_model = xgb3_pipe.named_steps['model']
xgb3_imp = pd.Series(
    xgb3_model.feature_importances_,
    index=feature_names3_clean
).sort_values(ascending=False)

print("Top 10 Feature Importances — XGBoost DS3:")
print(xgb3_imp.head(10).round(4))

plt.figure(figsize=(10, 6))
sns.barplot(x=xgb3_imp.head(10).values,
            y=xgb3_imp.head(10).index,
            hue=xgb3_imp.head(10).index,
            palette='magma',
            legend=False)
plt.title('Top 10 Feature Importances — XGBoost DS3', fontweight='bold')
plt.xlabel('Importance Score')
plt.tight_layout()
plt.show()

import numpy as np

lr3_model = lr3_pipe.named_steps['model']

coef3_df = pd.DataFrame({
    'feature':     feature_names3_clean,
    'coefficient': lr3_model.coef_[0],
    'odds_ratio':  np.exp(lr3_model.coef_[0])
}).sort_values('coefficient', ascending=False)

print("Logistic Regression Coefficients — DS3:")
print(coef3_df.round(4).to_string())

plt.figure(figsize=(10, 8))
colors = ['#F44336' if c > 0 else '#2196F3'
          for c in coef3_df['coefficient']]
plt.barh(coef3_df['feature'], coef3_df['coefficient'], color=colors)
plt.axvline(0, color='black', linewidth=0.8)
plt.title('Logistic Regression Coefficients — DS3\n(Red = increases risk, Blue = decreases risk)',
          fontweight='bold')
plt.xlabel('Coefficient Value')
plt.tight_layout()
plt.show()

comparison3 = pd.DataFrame({
    'RandomForest': importances3,
    'XGBoost':      xgb3_imp,
}).round(4)

print("Feature Importance Comparison — DS3:")
print(comparison3.sort_values('RandomForest', ascending=False).head(12))

"""# **CROSS VALIDATION**"""

from sklearn.model_selection import cross_val_score, StratifiedKFold
import numpy as np
import pandas as pd

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)

models3_to_cv = {
    'Logistic Regression': lr3_pipe,
    'Random Forest':       rf3_pipe,
    'XGBoost':             xgb3_pipe
}

cv3_results = {}

for name, pipe in models3_to_cv.items():
    print(f"Running cross validation for {name}...")

    scores_f1 = cross_val_score(
        pipe, X3, y3,
        cv=cv,
        scoring='f1',
        n_jobs=-1
    )

    scores_auc = cross_val_score(
        pipe, X3, y3,
        cv=cv,
        scoring='roc_auc',
        n_jobs=-1
    )

    scores_recall = cross_val_score(
        pipe, X3, y3,
        cv=cv,
        scoring='recall',
        n_jobs=-1
    )

    cv3_results[name] = {
        'F1 Mean':      round(scores_f1.mean(), 4),
        'F1 Std':       round(scores_f1.std(), 4),
        'AUC Mean':     round(scores_auc.mean(), 4),
        'AUC Std':      round(scores_auc.std(), 4),
        'Recall Mean':  round(scores_recall.mean(), 4),
        'Recall Std':   round(scores_recall.std(), 4),
    }

    print(f"  F1:     {scores_f1.mean():.4f} ± {scores_f1.std():.4f}")
    print(f"  AUC:    {scores_auc.mean():.4f} ± {scores_auc.std():.4f}")
    print(f"  Recall: {scores_recall.mean():.4f} ± {scores_recall.std():.4f}")
    print()

print("Done.")

cv3_df = pd.DataFrame(cv3_results).T
print("Cross Validation Results — DS3")
print("=" * 50)
print(cv3_df)

import matplotlib.pyplot as plt

fig, axes = plt.subplots(1, 3, figsize=(15, 5))
metrics = [
    ('f1',      'F1 Score'),
    ('roc_auc', 'AUC-ROC'),
    ('recall',  'Recall')
]

for ax, (scoring, title) in zip(axes, metrics):
    fold_scores = {}
    for name, pipe in models3_to_cv.items():
        scores = cross_val_score(
            pipe, X3, y3,
            cv=cv,
            scoring=scoring,
            n_jobs=-1
        )
        fold_scores[name] = scores

    ax.boxplot(fold_scores.values(),
               tick_labels=[n.replace(' ', '\n')
                            for n in fold_scores.keys()])
    ax.set_title(f'{title} — 5 Fold CV', fontweight='bold')
    ax.set_ylabel(title)
    ax.grid(True, alpha=0.3)

plt.suptitle('Cross Validation Stability — DS3',
             fontsize=13, fontweight='bold', y=1.02)
plt.tight_layout()
plt.show()

# Fill in DS1 and DS2 CV results manually
previous_cv = {
    'DS1_LogisticRegression': {'cv_f1_mean': 0.5683, 'cv_f1_std': 0.0027,
                                'cv_auc_mean': 0.9617, 'cv_recall_mean': 0.8788},
    'DS1_RandomForest':       {'cv_f1_mean': 0.7867, 'cv_f1_std': 0.0021,
                                'cv_auc_mean': 0.9611, 'cv_recall_mean': 0.6858},
    'DS1_XGBoost':            {'cv_f1_mean': 0.6471, 'cv_f1_std': 0.0056,
                                'cv_auc_mean': 0.9763, 'cv_recall_mean': 0.8818},
    'DS2_LogisticRegression': {'cv_f1_mean': 0.7702, 'cv_f1_std': 0.0012,
                                'cv_auc_mean': 0.8225, 'cv_recall_mean': 0.7651},
    'DS2_RandomForest':       {'cv_f1_mean': 0.8248, 'cv_f1_std': 0.0008,
                                'cv_auc_mean': 0.7945, 'cv_recall_mean': 0.1539},
    'DS2_XGBoost':            {'cv_f1_mean': 0.7668, 'cv_f1_std': 0.0021,
                                'cv_auc_mean': 0.8248, 'cv_recall_mean': 0.7764},
}

for key, cv_vals in previous_cv.items():
    for metric, value in cv_vals.items():
        results[key][metric] = value

print(pd.DataFrame(results).T.to_string())